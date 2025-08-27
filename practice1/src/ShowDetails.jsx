

const ShowDetails = ({ name, rating, summary, canWatch }) => {
  return (
    <div className="top-left-container">
      <div>
        <img src="/images/image.png" alt="image.png" />
      </div>
      <h2>Name: {name}</h2>
      <h3>Rating: {rating}</h3>
      <p>summary : {summary}</p>
      <button>{canWatch()}</button>
    </div>
  );
};

export default ShowDetails;
