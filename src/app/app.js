const imageInput = document.getElementById('imageInput');
const previewContainer = document.getElementById('imagePreviewContainer');
const previewImage = document.getElementById('imagePreview');
const resultPreviewImage = document.getElementById('previewImage');

function showImagePreview(file) {
    if (!file || !file.type.startsWith('image/')) {
        previewContainer.style.display = 'none';
        previewImage.src = '';
        resultPreviewImage.src = '';
        return;
    }

    const reader = new FileReader();
    reader.onload = function(event) {
        previewImage.src = event.target.result;
        resultPreviewImage.src = event.target.result;
        previewContainer.style.display = 'block';
    };
    reader.readAsDataURL(file);
}

imageInput.addEventListener('change', function() {
    showImagePreview(this.files[0]);
});

document.getElementById('testForm').addEventListener('reset', function() {
    previewContainer.style.display = 'none';
    previewImage.src = '';
    resultPreviewImage.src = '';
});

document.getElementById('testForm').addEventListener('submit', function(e) {
    e.preventDefault();

    const textInput = document.getElementById('textInput').value;
    const selectedImage = imageInput.files[0];

    if (textInput && selectedImage) {
        document.getElementById('resultText').textContent = textInput;
        document.getElementById('resultImage').textContent = selectedImage.name;
        showImagePreview(selectedImage);
        document.getElementById('result').style.display = 'block';

        console.log('Form submitted:', { text: textInput, image: selectedImage.name });
    }
});
