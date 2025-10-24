interface Props {
  label: string;
  heading: string;
  className?: string;
}

export const Container = (props: Props) => {
  const { label, heading, className } = props;

  return (
    <>
      <div className="label">{label}</div>
      <div className={`container ${className}`}>
        <div className="heading-wrapper">
        <h1>{heading}</h1>
        </div>
      </div>
    </>
  );
};
