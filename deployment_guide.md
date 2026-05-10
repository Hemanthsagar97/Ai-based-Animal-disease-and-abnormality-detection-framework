# Deployment Guide: Real Model Version

This guide is optimized to run your **Real AI Model** (236MB).
Because the model is large and requires significant RAM, we will use **Hugging Face Spaces** for the backend (which gives 16GB RAM for free!) instead of Render.

## Overview
1.  **Backend**: Hugging Face Space (Docker) - Hosts your API + Large Model.
2.  **Frontend**: Vercel - Hosts your React App.

---

## Part 1: Backend (Hugging Face Spaces)
This is where your Python API and `.h5` model will live.

### 1. Create the Space
1.  Sign up/Log in to [huggingface.co](https://huggingface.co/).
2.  Click **New Space**.
3.  **Name**: `animal-disease-backend`
4.  **License**: `mit` (optional)
5.  **SDK**: Choose **Docker**.
6.  **Visibility**: Public.
7.  Click **Create Space**.

### 2. Upload Your Backend Code
Now we need to put your `backend/` folder contents into this Space.

**Method A: The Easy Way (Web Upload)**
1.  Go to the **Files** tab of your new Space.
2.  Click **Add file** -> **Upload files**.
3.  Drag and drop **ALL files inside your `backend/` folder** into the box.
    *   Include: `main.py`, `inference.py`, `fusion.py`, `requirements.txt`, `Dockerfile`, etc.
4.  **Important**: You also need to upload the `models/` folder.
    *   On your computer, ensure `disease_classifier.h5` is inside `backend/models/` (create the folder if needed and copy the model there).
    *   Upload the `models` folder structure.
5.  Commit the changes (Message: "Initial commit").

**Method B: The Pro Way (Git)**
1.  Clone the repository shown in your Space:
    ```bash
    git clone https://huggingface.co/spaces/YOUR_USERNAME/animal-disease-backend
    ```
2.  Copy all files from your local `e:\Abnormality Detection in Animals\backend\*` into this new folder.
3.  **Ensure the model file** is copied to `models/disease_classifier.h5` in the new folder.
4.  Install Git LFS (if not installed) and track the model:
    ```bash
    git lfs install
    git lfs track "*.h5"
    ```
5.  Push:
    ```bash
    git add .
    git commit -m "Deploy backend with model"
    git push
    ```

### 3. Verify Backend
*   Once files are uploaded, Hugging Face will automatically "Build" your Docker container.
*   Watch the **Logs** tab.
*   When it says "Running", click the **Embed this space** button (top right) or look at the URL.
*   Your API URL will look like: `https://your-username-animal-disease-backend.hf.space` (Note: ensure it is `https` and ends with `.hf.space`).
*   **Test it**: Open `https://your-username-animal-disease-backend.hf.space/docs` to see the API docs.

---

## Part 2: Frontend (Vercel)

### 1. Update Code (One time check)
Ensure your `frontend/src/api.ts` is ready (I already did this for you!). It looks for `VITE_API_URL`.

### 2. Publish Frontend Code
1.  Create a separate GitHub repository for your project.
2.  **Important**: Do NOT upload the huge `backend/models` folder to GitHub.
    *   Your `.gitignore` already handles this.
3.  Push your project to GitHub.

### 3. Deploy on Vercel
1.  Go to [vercel.com](https://vercel.com/) -> **Add New** -> **Project**.
2.  Import your GitHub repo.
3.  **Root Directory**: Set to `frontend`.
4.  **Environment Variables**:
    *   Key: `VITE_API_URL`
    *   Value: Your Hugging Face URL (e.g., `https://rahul-animal-disease-backend.hf.space`)
    *   *Warning*: Do NOT put a trailing slash `/` at the end.
5.  Click **Deploy**.

---

## Summary
*   **Git/GitHub**: Holds your code (Frontend + Backend scripts), but NOT the heavy model.
*   **Hugging Face**: Holds your Backend + Heavy Model (runs the brain).
*   **Vercel**: Holds your Frontend (the UI).

Enjoy your real-time AI app!
