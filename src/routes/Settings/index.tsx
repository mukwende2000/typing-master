import Select from "./components/Select";

function index() {
  const soundOptions = [
    { value: "on", text: "Sounds on" },
    { value: "off", text: "Sounds off" },
  ];
  const speedOptions = [
    { value: "kmp", text: "KMP (keystrokes/min)" },
    { value: "wpm", text: "WPM (words/min)" },
  ];
  const screenOptions = [
    { value: "maximum", text: "Maximized window" },
    { value: "small", text: "Small window" },
    { value: "full", text: "Full screen" },
  ];
  return (
    <div>
      <h1 className="text-3xl text-green-100 mb-2">Settings</h1>

      <div className="flex justify-between">
        <div>
          <Select id="sounds" label="Sounds" options={soundOptions} />
          <div className="mt-3">
            <input type="checkbox" />
            <label htmlFor="sound-button">Play theme</label>
          </div>
        </div>
        <Select id="Speed" label="Speed Unit" options={speedOptions} />
        <div>
          <Select id="screen" label="Screen Size" options={screenOptions} />
          <p className="text-xs w-40 mt-3">
            This setting will take effect the next time you start TypingMaster
          </p>
        </div>

        {/* <div className="flex justify-between mt-5">
         

        </div> */}
      </div>
    </div>
  );
}

export default index;
