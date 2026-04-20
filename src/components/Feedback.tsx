import { useState } from "react";


const Feedback: React.FC = () => {
    const [formData, setFormData] = useState({
        studentName: "",
        course: "",
        rating: "",
        comments: "",
    });

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
    ) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!formData.studentName || !formData.course || !formData.rating || !formData.comments) {
            alert("All fields are required");
            return;
        }

        const ratingNum = Number(formData.rating);
        if (ratingNum < 1 || ratingNum > 5) {
            alert("Rating must be between 1 and 5");
            return;
        }

        try {
            const res = await fetch("http://localhost:5000/feedback", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    studentName: formData.studentName,
                    course: formData.course,
                    rating: ratingNum,
                    comments: formData.comments,
                }),
            });

            const data = await res.json();
            alert(data.message);

            setFormData({
                studentName: "",
                course: "",
                rating: "",
                comments: "",
            });
        } catch (error) {
            console.error(error);
            alert("Error submitting feedback");
        }
    };

    return (
        <form onSubmit={handleSubmit}>

            <input
                type="text"
                name="studentName"
                placeholder="Student Name"
                value={formData.studentName}
                onChange={handleChange}
            />

            <select name="course" value={formData.course} onChange={handleChange}>
                <option value="">-- Select Course --</option>
                <option value="PROGIT2">SEAMAN</option>
                <option value="APPTECH1">ENG</option>
                <option value="NETTECH1">CRIM</option>
                <option value="DBTECH1">IT</option>
            </select>

            <p>Rating:</p>
            {[1, 2, 3, 4, 5].map((num) => (
                <label key={num}>
                    <input
                        type="radio"
                        name="rating"
                        value={String(num)}
                        checked={formData.rating === String(num)}
                        onChange={handleChange}
                    />
                    {num}
                </label>
            ))}

            <textarea
                name="comments"
                placeholder="Comments"
                value={formData.comments}
                onChange={handleChange}
            />

            <button>Submit Feedback</button>

        </form>
    );
};

export default Feedback;