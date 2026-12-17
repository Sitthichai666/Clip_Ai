# python3 tools/depth.py img/ depth/  -> 540x960 grayscale depth png (white = near)
import sys, os, numpy as np, onnxruntime as ort
from PIL import Image, ImageFilter
src, dst = sys.argv[1], sys.argv[2]; os.makedirs(dst, exist_ok=True)
s = ort.InferenceSession('/tmp/midas/model-small.onnx')
mean = np.array([0.485, 0.456, 0.406]); std = np.array([0.229, 0.224, 0.225])
for f in sorted(os.listdir(src)):
    if not f.endswith('.jpg'): continue
    im = Image.open(os.path.join(src, f)).convert('RGB')
    x = (np.asarray(im.resize((256, 256), Image.BICUBIC)) / 255.0 - mean) / std
    d = s.run(None, {'0': x.transpose(2, 0, 1)[None].astype(np.float32)})[0][0]
    d = (d - d.min()) / (d.max() - d.min() + 1e-6)
    out = Image.fromarray((d * 255).astype(np.uint8)).resize((540, 960), Image.BICUBIC)
    out = out.filter(ImageFilter.MaxFilter(9)).filter(ImageFilter.GaussianBlur(6))
    out.save(os.path.join(dst, f.replace('.jpg', '.png')))
    print(f)
