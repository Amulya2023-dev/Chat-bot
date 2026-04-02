import { useState } from "react";
import api from "../api/axios";

export default function UploadDocument() {
    const [file, setFile] = useState(null);
    const [message, setMessage] = useState("");

    const handleUpload = async () => {
        if (!file) return;

        const formData = new FormData();
        formData.append("file", file);

        try {
            const res = await api.post("/documents/upload", formData, {
                headers: {
                    "Content-Type": "multipart/form-data",
                },
            });
            setMessage(res.data.message);
        } catch (error) {
            setMessage("Upload failed");
        }
    };

    return (
        <div>
            <h2>Upload HR Policy</h2>
            <input type="file" accept=".pdf" onChange={(e) => setFile(e.target.files[0])} />
            <button onClick={handleUpload}>Upload</button>
            <p>{message}</p>
        </div>
    );
}