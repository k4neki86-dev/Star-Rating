import { useState } from "react"
import { FaStar } from "react-icons/fa"

export default function StarRating() {
    const [mouseOver, setMouseOver] = useState(null);
    const [rating, setRating] = useState(0);
    function handleClick(currentId) {
        setRating(currentId);
    }

    function handleMouseOver(currentId) {
        setMouseOver(currentId);
    }

    function handleMouseLeave() {
        setMouseOver(null)
    }

    return (
        <div className="rating-container">
            <h1>Star Rating</h1>
            <div className="flex-container">
                {
                    new Array(10).fill(null).map((_, index) => {
                        index += 1;
                        return (
                            <div
                                key={index}
                                className={index <= rating || index <= mouseOver ? "rating" : "star"}
                                onClick={() => handleClick(index)}
                                onMouseOver={() => handleMouseOver(index)}
                                onMouseLeave={() => handleMouseLeave()}
                            >
                                <FaStar size={40} />
                            </div>
                        )
                    })
                }
            </div>
            <h3>Rating: {rating} Stars</h3>
        </div>
    )
}