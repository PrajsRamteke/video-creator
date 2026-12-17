"""Verify the review exports, including audio and visual activity in each second."""
import json
import subprocess
import xml.etree.ElementTree as ET
from pathlib import Path
from zipfile import ZipFile
import numpy as np

root = Path(__file__).resolve().parent.parent
for subdir, expected in [('cast',12), ('world/sets',6), ('world/props',91)]:
    files = list((root/subdir).glob('*.svg'))
    assert len(files) == expected, subdir
    for file in files:
        nodes = list(ET.parse(file).getroot().iter())
        assert any(node.tag.endswith(('path','rect','ellipse')) for node in nodes), file
        assert not any(node.tag.endswith('image') for node in nodes), file
with ZipFile(root/'samples/hipi-vector-library.zip') as archive:
    assert archive.testzip() is None
    for file in [*(root/'cast').glob('*.svg'), *(root/'world').rglob('*')]:
        if file.is_file():
            assert archive.read(str(file.relative_to(root))) == file.read_bytes(), file
for title, seconds in [('the-squeaky-biscuit',26), ('the-moon-has-ears',28)]:
    movie = root/'samples'/f'{title}.mp4'
    probe = json.loads(subprocess.check_output(['ffprobe','-v','error','-show_streams','-show_format','-of','json',str(movie)]))
    video, sound = probe['streams']
    assert (video['width'],video['height'],video['r_frame_rate'],video['nb_frames']) == (1920,1080,'24/1',str(seconds*24))
    assert sound['channels'] == 2 and abs(float(sound['duration'])-seconds)<.03
    def decode(args):
        return subprocess.check_output(['ffmpeg','-v','error','-xerror','-i',str(movie),*args,'-'])
    frames = np.frombuffer(decode(['-an','-vf','fps=4,scale=160:90','-pix_fmt','gray','-f','rawvideo']),np.uint8).reshape(seconds,4,90,160)
    delta=np.abs(np.diff(frames.astype(np.int16),axis=1))
    assert np.all(np.max(delta,axis=(1,2,3))>5), 'A full second froze'
    assert np.all(np.std(frames,axis=(2,3))>10), 'Blank frame'
    audio=np.frombuffer(decode(['-vn','-ar','24000','-ac','2','-f','f32le']),np.float32)[:seconds*24000*2].reshape(seconds,24000,2)
    assert np.all(np.max(abs(audio),axis=(1,2))>.008) and np.max(abs(audio))<1, 'Audio check failed'
    print(f'{title}: {seconds*24} frames, {seconds} active picture and sound intervals, stereo, 1080p')
