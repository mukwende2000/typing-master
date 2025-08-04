import { satellite_p1, satellite_p2, satellite_p3 } from "../../../data/texts";

function Definition() {
  return (
    <section className="basis-full">
      <h1 className="text-3xl text-green-100 mb-2">Satellite</h1>
      <div>
        <h2 className="font-bold">What Is The Satellite</h2>
        <p className="text-sm">{satellite_p1}</p>
        <br />
        <p className="text-sm">{satellite_p2}</p>
        <br />
        <p className="text-sm">{satellite_p3}</p>
      </div>
    </section>
  );
}

export default Definition;
