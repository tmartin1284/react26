import "../App.css";

type BotonFutbolProps = {
  info: string;
};
export default function BotonFutbol({ info }: BotonFutbolProps) {
  if (info.endsWith(".mp4"))
    return (
      <>
        <video controls>
          <source src={info} type="video/mp4" />
        </video>
      </>
    );
  else {
    return (
      <>
        <img src={info} alt="Info" />
      </>
    );
  }
}
