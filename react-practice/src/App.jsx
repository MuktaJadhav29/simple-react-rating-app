import './App.css';
import React, {useState} from "react"; 

function App(){
  return(
    <RatingWidget/>
  )}

  function Starts(props) {
    return(
      <div className="stars" onMouseLeave={() => props.setHover(0)} >
        
        <span onClick={() => props.setRating(1)} 
          onMouseEnter={() => props.setHover(1)} 
          style={{ color: (props.hover || props.rating) >= 1 ? 'gold' : 'rgb(15, 15, 14)' }}> * </span>
        
        <span onClick={() => props.setRating(2)} 
          onMouseEnter={() => props.setHover(2)} 
          style={{ color: (props.hover || props.rating) >= 2 ? 'gold' : 'rgb(15, 15, 14)' }}> * </span>
        
        <span onClick={() => props.setRating(3)} 
          onMouseEnter={() => props.setHover(3)} 
          style={{ color: (props.hover || props.rating) >= 3 ? 'gold' : 'rgb(15, 15, 14)' }}> * </span>

        <span onClick={() => props.setRating(4)} 
          onMouseEnter={() => props.setHover(4)} 
          style={{ color: (props.hover || props.rating) >= 4 ? 'gold' : 'rgb(15, 15, 14)' }}> * </span>

        <span onClick={() => props.setRating(5)} 
          onMouseEnter={() => props.setHover(5)} 
          style={{ color: (props.hover || props.rating) >= 5 ? 'gold' : 'rgb(15, 15, 14)' }}> * </span>

      </div>
    )
  }

  function RatingWidget() {

    const [rating, setRating] = useState(0); 
    const [hover, setHover] = useState(0); 
    return (
    <div>
        
        <Starts
          rating={rating}
          setRating={setRating}
          hover={hover}
          setHover={setHover}
        />
        
        <p>Your saved rating: {rating} out of 5</p>
  </div>
     
  );
}

export default RatingWidget;
