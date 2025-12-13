import MyIcon from "@/components/MyIcon";
import { useNavigate } from "@umijs/max";
import { Button, Col, Row, Segmented } from "antd";
interface TopProps {
  formDesign: string;
  onChangeFormDesign: (val: string) => void | undefined;
  publicData?: any[];
}

const Top = (props: TopProps) => {
  const { formDesign, onChangeFormDesign, publicData } = props;

  const navigator = useNavigate();
  return (
    <div>
      <div className="text-center sticky top-0 z-10 p-2 bg-slate-700">
        <Row justify="start">
          <Col span={8}>
            <h1 className="text-white text-left h-full flex items-center">
              Zenova表单设计
            </h1>
          </Col>
          <Col span={8}>
            <Segmented
              value={formDesign}
              onChange={(val: any) => onChangeFormDesign(val)}
              options={[
                {
                  value: "pc",
                  icon: <MyIcon iconName="nova-pc" />,
                  label: "PC端设计",
                },
                {
                  value: "phone",
                  icon: <MyIcon iconName="nova-shouji" />,
                  label: "移动端设计",
                },
              ]}
            />
          </Col>
          <Col span={8}>
            <div className="flex justify-end items-center gap-2">
              <Button
                onClick={() => {
                  console.log(publicData);
                }}
              >
                <MyIcon iconName="nova-caogaoxiang" />
                草稿
              </Button>
              <Button
                type="primary"
                onClick={() => {
                  console.log(publicData);
                }}
              >
                <MyIcon iconName="nova-fabu" />
                发布
              </Button>
              <Button
                type="primary"
                danger
                onClick={() => {
                  navigator("/sys");
                }}
              >
                <MyIcon iconName="nova-tuichu1" />
                退出
              </Button>
            </div>
          </Col>
        </Row>
      </div>
    </div>
  );
};

export default Top;
