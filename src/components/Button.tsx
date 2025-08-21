import { useState } from "react";

interface Props {
  onClick: () => void;
  usageType: string;
}

function Button({ onClick, usageType }: Props) {
  //let btnClasses = "btn btn-" + usageType;
  //   let [btnType, setbtnType] = useState("btn btn-primary");
  //   setbtnType("btn btn-" + usageType);
  return (
    <button onClick={onClick} type="button" className={"btn btn-" + usageType}>
      Primary
    </button>
  );
}

export default Button;
