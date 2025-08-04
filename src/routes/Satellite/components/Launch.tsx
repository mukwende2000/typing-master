function Launch() {
  return (
    <div className="basis-full">
      <h2 className="mb-3 text-2xl text-green-700">Launch Satellite</h2>
      <section className="pb-10 pt-2 border-b border-t">
        <h3 className="font-bold">Automatic Launch</h3>
        <p className="text-sm">When User "mukwende" start windows...</p>
        <select name="" id="" className=" mb-3 text-sm">
          <option value="">launch satellite Automatically</option>
          <option value="">Ask before launching</option>
          <option value="">Do not launch satellite</option>
        </select>
        <p className="text-sm">
          When Windows is started, satellite will ask if you want to enable it.
          Recommended, if several people use this Windows account
        </p>
      </section>
      <section className="my-3">
        <h3 className="font-bold">Set Notifications</h3>
        <div className="text-sm">
          <input type="checkbox" name="" id="" className="mr-3" />
          <label htmlFor="">Notify me when training is needed</label>
        </div>
        <div>
          <input type="checkbox" name="" id="" className="mr-3" />
          <label htmlFor="">Notify me to take a break every...</label>
        </div>
        <select name="" id="" className="ml-6">
          <option value="">30 min</option>
          <option value="">60 min</option>
          <option value="">1.5 hours</option>
          <option value="">2 hours</option>
          <option value="">2.5 hours</option>
          60 min 1.5 hours 2 hours 2.5 hours
        </select>
      </section>
      <section>
        <h3 className="font-bold">Security Information</h3>
        <div>
          <input type="checkbox" name="" id="" className="mr-3" />
          <label htmlFor="" className="text-sm">
            Do not collect words (high security)
          </label>
        </div>
      </section>
      <div className="flex items-center flex-col">
        <button className="block">Launch</button>
        <button className="block">Launch later</button>
      </div>
    </div>
  );
}

export default Launch;
