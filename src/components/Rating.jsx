import { FaStar } from "react-icons/fa";
import { FaStarHalfStroke } from "react-icons/fa6";
import { FaRegStar } from "react-icons/fa";

function Rating({ value = 0, size }) {
  const stars = [];
  for (let index = 1; index <= 5; index += 1) {
    if (value >= index - 0.25) stars.push("full");
    else if (value >= index - 0.75) stars.push("half");
    else stars.push("empty");
  }
  const style = size ? { fontSize: size } : undefined;
  return (
    <div className="stars" aria-label={`Rated ${Number(value).toFixed(1)} out of 5`}>
      {stars.map((kind, index) => {
        if (kind === "full") return <FaStar key={index} style={style} />;
        if (kind === "half") return <FaStarHalfStroke key={index} style={style} />;
        return <FaRegStar key={index} style={style} className="empty-star" />;
      })}
    </div>
  );
}

export default Rating;
