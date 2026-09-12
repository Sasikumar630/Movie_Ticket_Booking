import "./Trailer.scss";

const Trailer = ({ video }) => {

  if (!video) {

    return null;

  }

  return (

    <div className="trailer">

      <h2>Official Trailer</h2>

      <iframe
        src={`https://www.youtube.com/embed/${video.key}`}
        title="Trailer"
        allowFullScreen
      />

    </div>

  );

};

export default Trailer;