import { useModel } from "@umijs/max";
import AddressBookConfig from "./config/addressBook";
import BarcodeConfig from "./config/barcode";
import ButtonConfig from "./config/button";
import CardContainer from "./config/cardContainer";
import CascaderConfig from "./config/cascader";
import CheckBoxConfig from "./config/checkBox";
import DateConfig from "./config/datePicker";
import DateRangePickerConfig from "./config/dateRangePicker";
import DateTimeConfig from "./config/dateTime";
import DetailedTableConfig from "./config/detailedTable";
import DividerConfig from "./config/divider";
import EditorConfig from "./config/editor";
import InputConfig from "./config/input";
import MapConfig from "./config/map";
import MoneyConfig from "./config/money";
import NumberConfig from "./config/number";
import ObjectSelectConfig from "./config/objectSelect";
import OperationConfig from "./config/operation";
import PasswordConfig from "./config/password";
import QRCodeConfig from "./config/qrcode";
import RadioConfig from "./config/radio";
import RateConfig from "./config/rate";
import RelationObjectConfig from "./config/relationObject";
import SelectConfig from "./config/select";
import SliderConfig from "./config/slider";
import StepsConfig from "./config/steps";
import SwitchConfig from "./config/switch";
import TabContainer from "./config/tabContainer";
import TableHeader from "./config/tableHeader";
import TemplateImportConfig from "./config/templateImport";
import TextareaConfig from "./config/textarea";
import UploadConfig from "./config/upload";
const configComponents: any = {
  custom_input: InputConfig,
  custom_button: ButtonConfig,
  custom_select: SelectConfig,
  custom_addressBook: AddressBookConfig,
  custom_checkBox: CheckBoxConfig,
  custom_inputPassword: PasswordConfig,
  custom_inputTextarea: TextareaConfig,
  custom_inputNumber: NumberConfig,
  custom_inputMoney: MoneyConfig,
  custom_datePicker: DateConfig,
  custom_switch: SwitchConfig,
  custom_dateTimePicker: DateTimeConfig,
  custom_dateRangePicker: DateRangePickerConfig,
  custom_cascader: CascaderConfig,
  custom_rate: RateConfig,
  custom_radio: RadioConfig,
  custom_qrcode: QRCodeConfig,
  custom_barcode: BarcodeConfig,
  custom_detailedTable: DetailedTableConfig,
  custom_slider: SliderConfig,
  custom_upload: UploadConfig,
  custom_steps: StepsConfig,
  custom_tableHeader: TableHeader,
  custom_map: MapConfig,
  custom_operation: OperationConfig,
  custom_divider: DividerConfig,
  custom_editor: EditorConfig,
  custom_templateImport: TemplateImportConfig,
  custom_objectSelect: ObjectSelectConfig,
  custom_tabContainer: TabContainer,
  custom_relationObjectSelect: RelationObjectConfig,
  custom_cardContainer: CardContainer,
};
const Right = (props: any) => {
  const ConfigComponent = configComponents[props?.type] || null;
  const { selectedComponent } = useModel("form");
  return (
    <div className="w-full h-full overflow-y-auto overflow-x-hidden">
      {props?.type ? (
        <ConfigComponent
          key={selectedComponent?.componentId}
          component={selectedComponent}
          allComponents={props?.allComponents}
        />
      ) : (
        <div className="text-center h-full flex items-center justify-center text-gray-400">
          请点击选中设计器中的组件进行配置
        </div>
      )}
    </div>
  );
};
export default Right;
