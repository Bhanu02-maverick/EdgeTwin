pip install -r requirements.txt



python predict.pyThe 



API will run at: http://localhost:5000



Endpoint: POST /predict



Sample Request json:{

&#x20;   "machine\_type": "Pump",

&#x20;   "vibration\_rms": 4.2,

&#x20;   "temperature\_motor": 68.5,

&#x20;   "current\_phase\_avg": 12.4,

&#x20;   "pressure\_level": 31.8,

&#x20;   "rpm": 1450,

&#x20;   "hours\_since\_maintenance": 180,

&#x20;   "ambient\_temp": 29

}

Sample Response json:

{

&#x20;   "prediction": 0,

&#x20;   "failure\_probability": 12.35,

&#x20;   "health\_score": 87.65,

&#x20;   "risk\_level": "Low",

&#x20;   "confidence": 95.84,

&#x20;   "rul": 18

}

