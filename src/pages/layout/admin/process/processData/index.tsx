import ProcessApi from "@/api/methods/process";
import AddressBook from "@/components/DynamicComponent/components/PC/AddressBook";
import ProcessDesign from "@/components/ProcessDesign";
import { APPROVAL_OPRATION, stateMap } from "@/const/process";
import { flowToTreeData } from "@/utils/process";
import {
  DrawerForm,
  PageContainer,
  ProForm,
  ProFormDependency,
  ProFormRadio,
  ProFormSelect,
  ProFormSwitch,
  ProFormText,
  ProFormTextArea,
  ProFormTreeSelect,
  ProFormUploadDragger,
  ProTable,
} from "@ant-design/pro-components";
import { useRef, useState } from "react";

const ProcessData = () => {
  const columns: any = [
    {
      title: "流程编号",
      dataIndex: "serialNumber",
      key: "serialNumber",
    },
    {
      title: "流程名称",
      dataIndex: "processName",
      key: "processName",
    },
    {
      title: "当前节点提醒",
      dataIndex: "currentNodeTip",
      key: "currentNodeTip",
      search: false,
    },
    {
      title: "状态",
      dataIndex: "status",
      key: "status",
      render: (text: string) => stateMap[text],
    },
    {
      title: "创建时间",
      dataIndex: "createTime",
      key: "createTime",
    },
    {
      title: "更新时间",
      dataIndex: "updateTime",
      key: "updateTime",
    },
  ];
  const [open, setOpen] = useState(false);
  const [record, setRecord] = useState<any>({});
  // 流程实例列表
  const processDataTableRef = useRef<any>(null);
  return (
    <PageContainer>
      <ProTable
        columns={columns}
        actionRef={processDataTableRef}
        request={async (params: any) => {
          const res: any = await ProcessApi.getProcessDataList({
            current: params.current,
            pageSize: params.pageSize,
            filterConditionList: params?.filter || [],
          });
          return {
            success: res.code === "200",
            data: res?.data?.list || [],
            total: res?.total,
          };
        }}
        onRow={(record: any) => ({
          onClick: () => {
            setOpen(true);
            setRecord(record);
          },
        })}
      />
      {/* 详情页 */}
      <DrawerForm
        open={open}
        drawerProps={{
          destroyOnHidden: true,
          onClose: () => {
            setOpen(false);
          },
        }}
        // disabled
        title="流程实例详情"
        width="60%"
        initialValues={record}
      >
        <ProForm.Group>
          <ProFormText name="processName" width="md" label="流程名称" />
          <ProFormText name="serialNumber" width="md" label="流程编号" />
          <ProFormText name="currentNodeTip" width="md" label="当前节点提醒" />
        </ProForm.Group>
        <ProForm.Group>
          <ProFormSelect
            name="status"
            width="md"
            label="状态"
            valueEnum={stateMap}
          />
        </ProForm.Group>
        <ProForm.Group>
          <ProFormSwitch
            initialValue={
              record?.advancedConfig
                ?.onlyProcessParticipantsSeeAssociatedObjectData || false
            }
            name="onlyProcessParticipantsSeeAssociatedObjectData"
            label="是否仅流程参与人可见关联对象数据"
          />
          <ProFormSwitch
            initialValue={
              record?.advancedConfig?.sendNodeApprovalResultToInitiator || false
            }
            name="sendNodeApprovalResultToInitiator"
            label="是否将节点审批结果发送给发起人"
          />
          <ProFormSwitch
            initialValue={
              record?.advancedConfig?.sendProcessedApprovalResultToInitiator ||
              false
            }
            name="sendProcessedApprovalResultToInitiator"
            label="是否将流程处理结果发送给发起人"
          />
        </ProForm.Group>
        <ProcessDesign
          processDefinitionId={record?.processDefinitionId}
          nodeConfig={record?.processNodesContent}
          setNodeConfig={() => {}}
        />
        <ProFormRadio.Group
          name="operationType"
          width="md"
          label="审批操作"
          options={APPROVAL_OPRATION}
        />
        <ProFormTextArea name="opinion" label="审批意见" />
        <ProForm.Group>
          <ProFormTreeSelect
            name="skipToNodeId"
            width="md"
            label="跳过到节点"
            fieldProps={{
              treeData: flowToTreeData(record?.processNodesContent || []),
              treeDefaultExpandAll: true,
              showSearch: true,
              allowClear: true,
            }}
          />
          <ProFormDependency name={["operationType"]}>
            {({ operationType }) =>
              (operationType === "addSignature" ||
                operationType === "replaceHandler") && (
                <AddressBook width="md" label="选择处理人" />
              )
            }
          </ProFormDependency>
        </ProForm.Group>
        <ProFormUploadDragger
          name="attachmentInfoDTOList"
          width="md"
          label="上传附件"
        />
      </DrawerForm>
    </PageContainer>
  );
};
export default ProcessData;
