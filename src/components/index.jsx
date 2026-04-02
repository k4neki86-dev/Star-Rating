import { useState } from "react"
import { FaStar } from "react-icons/fa"

export default function StarRating() {
    const [mouseOver, setMouseOver] = useState(null);
    const [mouseLeave, setMouseLeave] = useState(null);
    const [rating, setRating] = useState(null);
    return (
        <div className="flex-container">
            {
                new Array(10).fill(null).map((star, index) => {
                    return(
                        <div
                            key={index}
                            className="star">
                            <FaStar size={40}/>
                        </div>
                    )
                })
            }
        </div>
    )
}