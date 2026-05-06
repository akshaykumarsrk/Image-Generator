from fastapi import FastAPI, File, UploadFile
from PIL import Image
from transformers import BlipProcessor, BlipForConditionalGeneration

app = FastAPI()

# Load model once (important)
processor = BlipProcessor.from_pretrained("Salesforce/blip-image-captioning-base")
model = BlipForConditionalGeneration.from_pretrained("Salesforce/blip-image-captioning-base")

@app.get("/")
def home():
    return {"message": "ML Service Running"}

@app.post("/generate-caption")
async def generate_caption(file: UploadFile = File(...)):
    image = Image.open(file.file).convert("RGB")

    inputs = processor(image, return_tensors="pt")
    output = model.generate(**inputs)

    caption = processor.decode(output[0], skip_special_tokens=True)

    return {"caption": caption}