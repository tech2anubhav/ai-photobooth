import axios from "axios";

export const getAllImages = async ({
  setImages,
  setLoading,
  setError,
  page,
}) => {
  try {
    const response = await axios.get(
      `https://dreamcast.co.in/s3image/explorefile.php?page=${page}`
    );
    if (response?.status === 200) {
      setImages((prevData) => [
        ...prevData.filter((item) => item !== 1),
        ...response.data,
      ]);
      setLoading(false);
    }
  } catch (err) {
    setError(true);
    setLoading(false);
  }
};

const clearError = (setError) => {
  setTimeout(() => {
    setError(null);
  }, 2000);
};

export const uploadImage = async ({ body, setLoading, setError, setUrl }) => {
  try {
    setLoading(true);

    const response = await axios.post(
      "https://wolf-popular-inherently.ngrok-free.app/roop/image",
      body,
      {
        headers: {
          Accept: "application/json",
          // If 'body' is FormData, do NOT manually set 'Content-Type'
          // axios sets it automatically with the correct boundary
        },
        withCredentials: false, // Only true if your backend sets cookies
      }
    );

    if (response?.data?.image) {
      setUrl(`data:image/jpeg;base64,${response.data.image}`);
    } else {
      setError("Something went wrong");
      clearError(setError);
    }
  } catch (err) {
    console.error("Upload error:", err);
    setError(
      err?.response?.data?.message || err?.message || "Something went wrong"
    );
    clearError(setError);
  } finally {
    setLoading(false);
  }
};

export const removeBackground = async ({
  body,
  setCamImage,
  setCamLoading,
  next,
}) => {
  try {
    setCamLoading(true);
    const response = await axios.post(
      "https://dreamcast.co.in/s3image/crop.php",
      body
    );
    if (response?.status === 200) {
      setCamImage(response?.data?.data);
      setCamLoading(false);
      next();
    }
  } catch (err) {
    return err;
  }
};
