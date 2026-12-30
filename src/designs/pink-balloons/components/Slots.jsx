export const Slot = ({ name }) => <i className="slot" data-l={name} />;

export const Slots = ({ name }) => (
  <div className="slots" aria-hidden="true">
    {[0, 1, 2, 3].map((i) => <Slot name={`${name}${i}`} key={i} />)}
  </div>
);
