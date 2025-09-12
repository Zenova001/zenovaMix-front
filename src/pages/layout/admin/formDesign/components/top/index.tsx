import { Col, Row } from "antd";
const Top = () => {
  return (
    <div>
      <div className="text-center sticky top-0 z-10 p-2 bg-slate-700">
        <Row justify="start">
          <Col span={8}>
            <h1 className="text-white text-left">Zenova表单设计</h1>
          </Col>
          <Col span={8}>col-6</Col>
          <Col span={8}>col-6</Col>
        </Row>
      </div>
    </div>
  );
};
export default Top;
