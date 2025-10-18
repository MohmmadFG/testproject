export default function TextField(props) {
  return (
    <div className="flex flex-col gap-[8px]">
      <label className={props.LabelStyle}>{props.Labelfield}</label>
      <input className={props.StyleInput} type={props.TypeText}></input>
    </div>
  );
}
