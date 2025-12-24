function Avatar(props) {
    console.log('Avatar props:', props);
  return (
    <div className="avatar">
      <img
        src={props.image}
        alt={props.altText}
      />
    </div>
  );
}

export default Avatar;