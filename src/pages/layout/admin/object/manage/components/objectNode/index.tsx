const ObjectNode = (props: { data: { label: string } }) => {
  return (
    <div className="w-[200px] h-[80px] relative bg-white border border-solid border-gray-300 rounded-md flex items-center justify-center">
      <div className="text-lg font-bold ">{props.data.label}</div>
    </div>
  );
};
export default ObjectNode;
