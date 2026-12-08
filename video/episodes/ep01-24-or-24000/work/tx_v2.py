import json
from faster_whisper import WhisperModel
m=WhisperModel("small",device="cpu",compute_type="int8")
p=("Twenty-four, Bhai, and you just lost the mark. Cambridge examiners actually flagged this in June 2024. "
   "Here is the question: 1.12 grams of calcium oxide makes ammonia. Find the volume in centimetre cubed. "
   "Step one: moles of calcium oxide, 1.12 divided by 56, zero point zero two moles. "
   "The ratio: one calcium oxide gives two ammonia, so zero point zero four moles of ammonia. "
   "Now the trap. Most students do zero point zero four times twenty-four: zero point nine six. Bhul! That answer is in decimetre cubed. "
   "The question wants centimetre cubed. One mole of gas is twenty-four thousand centimetre cubed, so the answer is nine hundred and sixty centimetre cubed. "
   "Answer in decimetre cubed? Multiply by twenty-four. Answer in centimetre cubed? Multiply by twenty-four thousand. "
   "Always check the unit first. Want more traps like this? Catalyze Academy. WhatsApp us or DM BATCH.")
segs,_=m.transcribe("voice_clean_v2.wav",language="en",word_timestamps=True,initial_prompt=p,beam_size=5)
W=[]
for s in segs:
    print(f"[{s.start:6.2f}-{s.end:6.2f}]{s.text}")
    W+= [{"w":w.word.strip(),"s":round(w.start,2),"e":round(w.end,2)} for w in s.words]
json.dump(W,open("clean_words_v2.json","w",encoding="utf-8"),indent=0)
print(" ".join(f"{x['w']}@{x['s']}" for x in W))
