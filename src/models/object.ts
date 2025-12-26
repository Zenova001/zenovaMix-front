import { useState } from "react";

export default function ObjectModel() {
  const [objectList, setObjectList] = useState<any[]>([]);
  const [selectedObject, setSelectedObject] = useState<any>({});
  const [loading, setLoading] = useState<boolean>(false);

  return {
    objectList,
    setObjectList,
    selectedObject,
    setSelectedObject,
    loading,
    setLoading,
  };
}
