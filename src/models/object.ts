import { useState } from "react";

export default function ObjectModel() {
  const [objectList, setObjectList] = useState<any[]>([]);
  const [selectedObject, setSelectedObject] = useState<any>({});
  const [loading, setLoading] = useState<boolean>(false);
  const [FormViewList, setFormViewList] = useState<any>([]);
  const [ListViewList, setListViewList] = useState<any>([]);
  const [DetailViewList, setDetailViewList] = useState<any>([]);
  return {
    objectList,
    setObjectList,
    selectedObject,
    setSelectedObject,
    loading,
    setLoading,
    FormViewList,
    setFormViewList,
    ListViewList,
    setListViewList,
    DetailViewList,
    setDetailViewList,
  };
}
