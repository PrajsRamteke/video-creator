import numpy as np,soundfile as sf,parselmouth as pm
from parselmouth.praat import call
from scipy.signal import sosfilt, butter
sr=24000
def shape(x,contour,amount=.62):
    s=pm.Sound(x,sr)
    m=call(s,'To Manipulation',.008,86,370)
    pitch=call(m,'Extract pitch tier')
    data=[(call(pitch,'Get time from index',i),call(pitch,'Get value at index',i)) for i in range(1,1+call(pitch,'Get number of points'))]
    call(pitch,'Remove points between',0.,s.duration)
    for t,f in data:
        ideal=np.interp(t/s.duration,np.linspace(0,1,len(contour)),contour)
        target=np.clip(f,ideal*.6,ideal*1.44)**(1-amount)*ideal**amount
        call(pitch,'Add point',float(t),float(target))
    call([pitch,m],'Replace pitch tier')
    return call(m,'Get resynthesis (overlap-add)').values[0][:len(x)]
def eq(x,k):
    x=sosfilt(butter(2,92,'highpass',fs=sr,output='sos'),x)
    x=x-.42*sosfilt(butter(2,390,'lowpass',fs=sr,output='sos'),x)
    x+=.42*sosfilt(butter(2,[550,1020],'bandpass',fs=sr,output='sos'),x)
    x+=.36*sosfilt(butter(1,[1850,4750],'bandpass',fs=sr,output='sos'),x)
    x=x/(np.sqrt(np.mean(x*x))+.0001)*(.145 if k==0 else .128)
    return .92*np.tanh(x/.91)

def deliver(wave,row):
    """Blend the model's phrasing with a light, word-specific pitch direction in Hz."""
    isdad=row['who']=='dad'
    question='?' in row['text']
    contour=row.get('pitch')
    if not contour:
        if isdad:
            contour=[165,185,201,182,171,201,219,187,172,163,198 if question else 131]
        else:
            contour=[207,196,182,214,227,217,196,187,171,190,231 if question else 142]
    if len(wave)>sr*.26:
        wave=shape(wave,contour,row.get('performance',.50))
    return eq(wave,0 if isdad else 1)
