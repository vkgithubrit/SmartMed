# import tensorflow as tf
# import numpy as np
# import sys
# import os
# from tensorflow.keras.preprocessing import image

# # Image size used during training
# IMAGE_SIZE = (224, 224)

# # Class names (modify according to your training dataset)
# CLASS_NAMES = ['adenocarcinoma', 'large.cell.carcinoma', 'normal', 'squamous.cell.carcinoma']

# def preprocess_image(img_path):
#     img = image.load_img(img_path, target_size=IMAGE_SIZE)
#     img_array = image.img_to_array(img)
#     img_array = img_array / 255.0
#     img_array = np.expand_dims(img_array, axis=0)
#     return img_array

# if __name__ == "__main__":

#     if len(sys.argv) != 2:
#         print("Usage: python lungpredict.py <image_path>")
#         sys.exit(1)

#     image_path = sys.argv[1]

#     script_dir = os.path.dirname(__file__)
#     model_path = os.path.join(script_dir, "lung_cancer_model.h5")

#     try:
#         model = tf.keras.models.load_model(model_path)
#     except Exception as e:
#         print(f"Error loading model: {e}")
#         sys.exit(1)

#     try:
#         img = preprocess_image(image_path)
#         prediction = model.predict(img)

#         predicted_class = np.argmax(prediction, axis=1)[0]
#         print(CLASS_NAMES[predicted_class])

#     except Exception as e:
#         print(f"Prediction Error: {e}")
#         sys.exit(1)

# import tensorflow as tf
# import numpy as np
# import sys
# import os
# from tensorflow.keras.preprocessing import image

# IMAGE_SIZE = (224, 224)

# CLASS_NAMES = [
#     'adenocarcinoma',
#     'large.cell.carcinoma',
#     'normal',
#     'squamous.cell.carcinoma'
# ]

# def preprocess_image(img_path):
#     img = image.load_img(img_path, target_size=IMAGE_SIZE)
#     img_array = image.img_to_array(img)
#     img_array = img_array / 255.0
#     img_array = np.expand_dims(img_array, axis=0)
#     return img_array

# if __name__ == "__main__":

#     image_path = sys.argv[1]

#     model_path = os.path.join(
#         os.path.dirname(__file__),
#         "trained_lung_cancer_model.h5"
#     )

#     print("Model Path:", model_path)
#     print("Exists:", os.path.exists(model_path))

#     model = tf.keras.models.load_model(model_path)

#     img = preprocess_image(image_path)

#     prediction = model.predict(img, verbose=0)

#     predicted_class = np.argmax(prediction)

#     print(CLASS_NAMES[predicted_class])

# import os

# script_dir = os.path.dirname(os.path.abspath(__file__))

# print("Script Dir:", script_dir)
# print("Files in folder:")
# print(os.listdir(script_dir))

# # model_path = os.path.join(
# #     script_dir,
# #     "trained_lung_cancer_model.h5"
# # )

# model_path = os.path.join(
#     os.path.dirname(__file__),
#     "best_model.hdf5"
# )

# print("Model Path:", model_path)
# print("Exists:", os.path.exists(model_path))

import os
import sys
import numpy as np
import tensorflow as tf
from tensorflow.keras.preprocessing import image

# Disable oneDNN warnings
os.environ["TF_ENABLE_ONEDNN_OPTS"] = "0"
os.environ["TF_CPP_MIN_LOG_LEVEL"] = "2"

# Change to (256,256) if your model was trained with that size
IMAGE_SIZE = (350, 350)

CLASS_NAMES = [
    "adenocarcinoma",
    "large.cell.carcinoma",
    "normal",
    "squamous.cell.carcinoma"
]

def preprocess_image(img_path):
    img = image.load_img(img_path, target_size=IMAGE_SIZE)
    img_array = image.img_to_array(img)
    img_array = img_array / 255.0
    img_array = np.expand_dims(img_array, axis=0)
    return img_array

if __name__ == "__main__":

    if len(sys.argv) != 2:
        print("Usage: python lungpredict.py <image_path>")
        sys.exit(1)

    image_path = sys.argv[1]

    script_dir = os.path.dirname(os.path.abspath(__file__))

    
    model_path = os.path.join(
        os.path.dirname(__file__),
        "dataset",
        "trained_lung_cancer_model.h5"
    )

    # print("Model Path:", model_path)
    # print("Exists:", os.path.exists(model_path))

    if not os.path.exists(model_path):
        print("Model file not found")
        sys.exit(1)

    try:
        model = tf.keras.models.load_model(model_path)

        img = preprocess_image(image_path)

        prediction = model.predict(img, verbose=0)

        predicted_class = np.argmax(prediction, axis=1)[0]

        print(CLASS_NAMES[predicted_class])

    except Exception as e:
        print(f"Prediction Error: {e}")
        sys.exit(1)