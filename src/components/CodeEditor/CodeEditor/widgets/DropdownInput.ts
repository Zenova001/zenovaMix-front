interface DropdownInputConfig {
    buttonText?: string;
    buttonStyle?: React.CSSProperties;
    customTip?: string;
    inputPlaceholder?: string;
    onValueChange?: (value: string) => void;
    onClose?: () => void;
    onOpen?: () => void;
    dropdownWidth?: 'auto' | string;
    maxHeight?: string;
    tipStyle?: React.CSSProperties;
    inputStyle?: React.CSSProperties;
}

export class DropdownInput {
    private config: DropdownInputConfig;
    private isOpen: boolean;
    private container: HTMLElement | null;
    private button: HTMLButtonElement | null;
    private dropdown: HTMLElement | null;
    private input: HTMLTextAreaElement | null;
    private closeTimer: NodeJS.Timeout | null;

    constructor(options: DropdownInputConfig = {}) {
        // 默认配置
        this.config = {
            buttonText: '点击输入',
            buttonStyle: {
                backgroundColor: '#3B82F6',
                color: 'white',
                padding: '8px 16px',
                borderRadius: '4px',
                border: 'none',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                transition: 'background-color 0.2s',
                fontSize: '14px',
                fontFamily: 'Arial, sans-serif',
                width: 'auto',
                height: '10px',
            },
            customTip: '这是自定义提示信息',
            inputPlaceholder: '请输入内容',
            onValueChange: (value) => {},
            onClose: () => {},
            onOpen: () => {},
            dropdownWidth: 'auto',
            maxHeight: '300px',
            tipStyle: {
                padding: '5px',
                backgroundColor: '#F3F4F6',
                color: '#4B5563',
                fontSize: '13px',
                borderBottom: '1px solid #E5E7EB',
                whiteSpace: 'pre-wrap',
                wordWrap: 'break-word',
                lineHeight: '1.5',
                maxHeight: '100px',
                overflowY: 'auto'
            },
            inputStyle: {
                width: '100%',
                padding: '8px',
                border: '1px solid #D1D5DB',
                borderRadius: '4px',
                fontSize: '14px',
                fontFamily: 'Arial, sans-serif',
                boxSizing: 'border-box',
                outline: 'none',
                resize: 'both',
                minHeight: '80px',
                maxHeight: '200px',
            },
            ...options
        };

        // 内部状态
        this.isOpen = false;
        this.container = null;
        this.button = null;
        this.dropdown = null;
        this.input = null;
        this.closeTimer = null;

        // 初始化组件
        this.init();
    }

    private init(): void {
        // 创建主容器
        this.container = document.createElement('div');
        this.container.style.position = 'relative';
        this.container.style.display = 'inline-block';

        // 创建按钮
        this.createButton();

        // 创建下拉框
        this.createDropdown();

        // 绑定事件
        this.bindEvents();
    }

    private createButton(): void {
        if (!this.container) return;

        this.button = document.createElement('button');
        this.button.type = 'button';

        // 应用按钮样式
        Object.assign(this.button.style, this.config.buttonStyle);

        // 设置按钮文本
        this.button.textContent = this.config.buttonText ?? '点击输入';


        // 添加按钮到容器
        this.container.appendChild(this.button);
    }

    private createDropdown(): void {
        if (!this.container) return;

        this.dropdown = document.createElement('div');
        this.dropdown.style.position = 'absolute';
        this.dropdown.style.top = '100%';
        this.dropdown.style.left = '0';
        this.dropdown.style.zIndex = '100';
        this.dropdown.style.backgroundColor = 'white';
        this.dropdown.style.border = '1px solid #E5E7EB';
        this.dropdown.style.borderRadius = '4px';
        this.dropdown.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)';
        this.dropdown.style.display = 'none';
        this.dropdown.style.transition = 'opacity 0.2s, transform 0.2s';
        this.dropdown.style.opacity = '0';
        this.dropdown.style.transform = 'translateY(-10px)';
        this.dropdown.style.minWidth = '100%';
        this.dropdown.style.overflow = 'hidden';

        // 设置下拉框宽度
        if (this.config.dropdownWidth !== 'auto') {
            this.dropdown.style.width = this.config.dropdownWidth ?? 'auto';

        }


        // 添加输入层
        this.createInputLayer();

        // // 添加自定义提示层
        // this.createTipLayer();

        this.dropdown.style.marginTop = '1px';

        // 添加下拉框到容器
        this.container.appendChild(this.dropdown);
    }

    private createTipLayer(): void {
        if (!this.dropdown) return;

        const tipLayer = document.createElement('div');
        tipLayer.className = 'di-tip';

        // 应用提示层样式
        Object.assign(tipLayer.style, this.config.tipStyle);

        // 设置提示内容
        tipLayer.innerHTML = this.config.customTip || '';

        // 添加到下拉框
        this.dropdown.appendChild(tipLayer);
    }

    private createInputLayer(): void {
        if (!this.dropdown) return;

        const inputContainer = document.createElement('div');
        inputContainer.style.padding = '5px';
        inputContainer.style.display = 'flex';

        this.input = document.createElement('textarea');
        this.input.className = 'di-input';

        // 应用输入框样式
        Object.assign(this.input.style, this.config.inputStyle);

        // 设置占位符
        this.input.placeholder = this.config.inputPlaceholder || '';

        // 添加到容器
        inputContainer.appendChild(this.input);
        this.dropdown.appendChild(inputContainer);
    }

    private bindEvents(): void {
        if (!this.button || !this.dropdown || !this.input || !this.container) return;

        // 鼠标悬停显示下拉框
        this.button.addEventListener('mouseenter', () => {
            this.openDropdown();
        });

        // 鼠标离开按钮延迟关闭下拉框
        this.button.addEventListener('mouseleave', (e) => {
            if (this.dropdown && !this.dropdown.contains(e.relatedTarget as Node)) {
                this.closeDropdown();
            }
        });

        // 鼠标在下拉框内时保持显示
        this.dropdown.addEventListener('mouseenter', () => {
            if (this.closeTimer) {
                clearTimeout(this.closeTimer);
            }
        });

        // 鼠标离开下拉框延迟关闭
        this.dropdown.addEventListener('mouseleave', (e) => {
            if (this.button && !this.button.contains(e.relatedTarget as Node)) {
                this.closeDropdown();
            }
        });

        // 点击外部关闭下拉框
        document.addEventListener('click', (e) => {
            if (this.container && !this.container.contains(e.target as Node)) {
                this.closeDropdown();
            }
        });

        // 输入内容变化监听
        this.input.addEventListener('input', () => {
            if (this.config.onValueChange) {
                this.config.onValueChange(this.input!.value);
            }
        });

        // 失去焦点时关闭下拉框
        this.input.addEventListener('blur', () => {
            setTimeout(() => {
                if (this.container && !this.container.contains(document.activeElement)) {
                    this.closeDropdown();
                }
            }, 200);
        });
    }

    private openDropdown(): void {
        if (this.isOpen || !this.dropdown || !this.input) return;

        if (this.closeTimer) {
            clearTimeout(this.closeTimer);
        }
        this.isOpen = true;

        // 重置下拉框大小
        this.dropdown.style.width =
            this.config.dropdownWidth === 'auto'
                ? `${this.button?.offsetWidth}px`
                : this.config.dropdownWidth ?? 'auto';
        this.dropdown.style.height = 'auto';

        // 显示下拉框
        this.dropdown.style.display = 'block';

        // 添加动画效果
        setTimeout(() => {
            if (this.dropdown) {
                this.dropdown.style.opacity = '1';
                this.dropdown.style.transform = 'translateY(0)';
            }
        }, 10);

        // 聚焦输入框
        setTimeout(() => {
            if (this.input) {
                this.input.focus();
            }
        }, 200);

        // 触发打开回调
        if (this.config.onOpen) {
            this.config.onOpen();
        }
    }

    private closeDropdown(): void {
        if (!this.isOpen || !this.dropdown) return;

        this.isOpen = false;

        // 添加关闭动画
        this.dropdown.style.opacity = '0';
        this.dropdown.style.transform = 'translateY(-10px)';

        // 延迟隐藏下拉框
        this.closeTimer = setTimeout(() => {
            if (this.dropdown) {
                this.dropdown.style.display = 'none';
                // 触发关闭回调
                if (this.config.onClose) {
                    this.config.onClose();
                }
            }
        }, 200);
    }

    // 获取DOM节点
    getElement(): HTMLElement | null {
        return this.container;
    }

    // 设置按钮文本
    setButtonText(text: string): void {
        this.config.buttonText = text;
        if (this.button) {
            this.button.textContent = text;
        }
    }

    // 设置自定义提示
    setCustomTip(tip: string): void {
        this.config.customTip = tip;
        const tipLayer = this.dropdown?.querySelector('.di-tip');
        if (tipLayer) {
            tipLayer.innerHTML = tip;
        }
    }

    // 设置输入框占位符
    setPlaceholder(text: string): void {
        this.config.inputPlaceholder = text;
        if (this.input) {
            this.input.placeholder = text;
        }
    }

    // 获取当前输入值
    getValue(): string {
        return this.input?.value || '';
    }

    // 设置输入值
    setValue(value: string): void {
        if (this.input) {
            this.input.value = value;
        }
        if (this.config.onValueChange) {
            this.config.onValueChange(value);
        }
    }
}