interface DropdownMultiSelectOption {
    value: string;
    label: string;
}

interface DropdownMultiSelectConfig {
    options?: DropdownMultiSelectOption[];
    placeholder?: string;
    width?: number;
    maxHeight?: number;
    searchable?: boolean;
    showSelectAll?: boolean;
    countTip?: string;
    singleSelect?: boolean;
    onChange?: (values: string[]) => void;
}

export class DropdownMultiSelect {
    private config: DropdownMultiSelectConfig;
    private selectedValues: string[];
    private container: HTMLDivElement | null;
    private trigger: HTMLDivElement | null;
    private content: HTMLDivElement | null;
    private searchInput: HTMLInputElement | null;
    private checkboxes: (HTMLInputElement | HTMLInputElement)[];

    constructor(options: DropdownMultiSelectConfig = {}) {
        // 默认配置
        this.config = {
            options: [],
            placeholder: '请选择...',
            width: 200,
            maxHeight: 200,
            searchable: true,
            showSelectAll: true,
            countTip: "selected",
            singleSelect: false,
            onChange: () => {},
            ...options
        };

        // 内部状态
        this.selectedValues = [];
        this.container = null;
        this.trigger = null;
        this.content = null;
        this.searchInput = null;
        this.checkboxes = [];

        // 初始化组件
        this.init();
    }

    // 初始化组件
    private init(): void {
        // 创建主容器
        this.container = document.createElement('div');
        this.container.className = 'dms-container';
        this.container.style.width = `${this.config.width}px`;
        this.container.style.fontFamily = 'Arial, sans-serif';
        this.container.style.position = 'relative';
        this.container.style.display = 'inline-block';
        this.container.style.verticalAlign = 'middle';
        this.container.style.margin = '0 4px';

        // 创建触发按钮
        this.createTrigger();

        // 创建下拉内容容器
        this.createContent();

        // 添加搜索框（如果启用）
        if (this.config.searchable) {
            this.createSearchInput();
        }

        // 添加全选按钮（如果启用且非单选模式）
        if (this.config.showSelectAll && !this.config.singleSelect) {
            this.createSelectAllButton();
        }

        // 创建选项列表
        this.createOptions();

        // 绑定事件
        this.bindEvents();

        // 初始更新
        this.updateSelectedDisplay();
    }

    private createTrigger(): void {
        if (!this.container) return;

        this.trigger = document.createElement('div');
        this.trigger.style.display = 'flex';
        this.trigger.style.alignItems = 'center';
        this.trigger.style.justifyContent = 'space-between';
        this.trigger.style.padding = '8px 12px';
        this.trigger.style.border = '1px solid #ccc';
        this.trigger.style.borderRadius = '4px';
        this.trigger.style.backgroundColor = 'white';
        this.trigger.style.cursor = 'pointer';
        this.trigger.style.boxSizing = 'border-box';
        this.trigger.style.transition = 'border-color 0.2s';
        this.trigger.style.height = '10px';

        const placeholderSpan = document.createElement('span');
        placeholderSpan.className = 'placeholder';
        placeholderSpan.textContent = this.config.placeholder ?? '请选择...';
        placeholderSpan.style.color = '#999';

        const valueDisplay = document.createElement('span');
        valueDisplay.className = 'selected-value';
        valueDisplay.style.maxWidth = '70%';
        valueDisplay.style.overflow = 'hidden';
        valueDisplay.style.textOverflow = 'ellipsis';
        valueDisplay.style.whiteSpace = 'nowrap';

        const countSpan = document.createElement('span');
        countSpan.className = 'selected-count';
        countSpan.textContent = this.config.singleSelect ? '' : `(${this.selectedValues.length})`;

        const arrowSpan = document.createElement('span');
        arrowSpan.className = 'arrow';
        arrowSpan.style.width = '0';
        arrowSpan.style.height = '0';
        arrowSpan.style.borderLeft = '5px solid transparent';
        arrowSpan.style.borderRight = '5px solid transparent';
        arrowSpan.style.borderTop = '6px solid #666';
        arrowSpan.style.transition = 'transform 0.2s';

        this.trigger.appendChild(placeholderSpan);
        this.trigger.appendChild(valueDisplay);
        this.trigger.appendChild(countSpan);
        this.trigger.appendChild(arrowSpan);
        this.container.appendChild(this.trigger);
    }

    private createContent(): void {
        if (!this.container) return;

        this.content = document.createElement('div');
        this.content.className = 'dms-content';
        this.content.style.position = 'absolute';
        this.content.style.top = '100%';
        this.content.style.left = '0';
        this.content.style.right = '0';
        this.content.style.border = '1px solid #ccc';
        this.content.style.borderTop = 'none';
        this.content.style.borderRadius = '0 0 4px 4px';
        this.content.style.backgroundColor = 'white';
        this.content.style.zIndex = '100';
        this.content.style.overflowY = 'auto';
        this.content.style.display = 'none';
        this.content.style.boxShadow = '0 2px 4px rgba(0, 0, 0, 0.1)';
        this.content.style.boxSizing = 'border-box';
        this.container.appendChild(this.content);
    }

    // 创建搜索输入框
    private createSearchInput(): void {
        if (!this.content) return;

        this.searchInput = document.createElement('input');
        this.searchInput.className = 'dms-searchInput';
        this.searchInput.type = 'text';
        this.searchInput.placeholder = '搜索...';
        this.searchInput.style.width = '100%';
        this.searchInput.style.padding = '8px 12px';
        this.searchInput.style.border = 'none';
        this.searchInput.style.borderBottom = '1px solid #eee';
        this.searchInput.style.boxSizing = 'border-box';
        this.searchInput.style.outline = 'none';
        this.content.appendChild(this.searchInput);
    }

    // 创建全选按钮
    private createSelectAllButton(): void {
        if (!this.content) return;

        const selectAllContainer = document.createElement('div');
        selectAllContainer.style.display = 'flex';
        selectAllContainer.style.alignItems = 'center';
        selectAllContainer.style.padding = '8px 12px';
        selectAllContainer.style.borderBottom = '1px solid #eee';

        const selectAllCheckbox = document.createElement('input');
        selectAllCheckbox.type = 'checkbox';
        selectAllCheckbox.id = 'select-all';

        const selectAllLabel = document.createElement('label');
        selectAllLabel.htmlFor = 'select-all';
        selectAllLabel.textContent = '全选';
        selectAllLabel.style.marginLeft = '8px';

        selectAllContainer.appendChild(selectAllCheckbox);
        selectAllContainer.appendChild(selectAllLabel);
        this.content.appendChild(selectAllContainer);

        // 绑定全选事件
        selectAllCheckbox.addEventListener('change', (e) => {
            const target = e.target as HTMLInputElement;; // 类型断言
            this.checkboxes.forEach(checkbox => {
                checkbox.checked = target.checked;
                checkbox.dispatchEvent(new Event('change'));
            });
        });
    }

    // 创建选项列表
    private createOptions(): void {
        if (!this.content || !this.config.options) return;

        const optionsContainer = document.createElement('div');
        optionsContainer.style.maxHeight = `${this.config.maxHeight}px`;
        optionsContainer.style.overflowY = 'auto';

        this.config.options.forEach(option => {
            const optionDiv = document.createElement('div');
            optionDiv.style.display = 'flex';
            optionDiv.style.alignItems = 'center';
            optionDiv.style.padding = '8px 12px';
            optionDiv.style.cursor = 'pointer';
            optionDiv.style.transition = 'background-color 0.2s';

            // 根据单选/多选模式使用不同的输入控件
            const inputType = this.config.singleSelect ? 'radio' : 'checkbox';
            const input = document.createElement('input');
            input.className = 'dms-option';
            input.type = inputType;
            input.dataset.value = option.value;
            input.dataset.label = option.label;
            input.style.marginRight = '8px';

            // 单选模式下需要设置相同的name属性
            if (this.config.singleSelect) {
                input.name = 'dropdown-radio-group';
            }

            const labelSpan = document.createElement('span');
            labelSpan.textContent = option.label;

            optionDiv.appendChild(input);
            optionDiv.appendChild(labelSpan);

            // 鼠标悬停效果
            optionDiv.addEventListener('mouseenter', () => {
                optionDiv.style.backgroundColor = '#f5f5f5';
            });

            optionDiv.addEventListener('mouseleave', () => {
                if (!input.checked) {
                    optionDiv.style.backgroundColor = '';
                }
            });

            // 选中状态样式
            input.addEventListener('change', () => {
                // 单选模式下，取消其他选项的选中状态
                if (this.config.singleSelect && input.checked) {
                    this.checkboxes.forEach(box => {

                        if (box !== input) {
                            box.checked = false;
                            if (box.parentElement) {
                                box.parentElement.style.backgroundColor = '';
                            }
                        }
                    });

                    // 单选模式下选择后自动关闭菜单
                    setTimeout(() => {
                        this.closeDropdown();
                    }, 100);
                }

                optionDiv.style.backgroundColor = input.checked ? '#e8f5e9' : '';
            });

            // 点击选项时触发选中
            optionDiv.addEventListener('click', (e) => {
                // 阻止冒泡到document的点击事件（避免菜单立即关闭）
                e.stopPropagation();

                // 单选模式下，如果点击的是已选中项，则不做处理
                if (this.config.singleSelect && input.checked) {
                    return;
                }

                // 切换选中状态
                input.checked = !input.checked;
                input.dispatchEvent(new Event('change'));
            });

            optionsContainer.appendChild(optionDiv);

            // 保存复选框引用
            this.checkboxes.push(input);
        });

        this.content.appendChild(optionsContainer);
    }

    // 绑定事件
    private bindEvents(): void {
        if (!this.trigger || !this.container) return;

        // 点击触发按钮切换下拉显示
        this.trigger.addEventListener('click', (e) => {
            e.stopPropagation();
            this.toggleDropdown();
        });

        // 点击外部关闭下拉
        document.addEventListener('click', (e) => {
            if (this.container && !this.container.contains(e.target as Node)) {
                this.closeDropdown();
            }
        });

        // 选项变化事件
        this.checkboxes.forEach(checkbox => {
            checkbox.addEventListener('change', () => {
                this.updateSelectedValues();
                this.updateSelectedDisplay();
                if (this.config.onChange) {
                    this.config.onChange(this.getSelectedValues());
                }
            });

            // 阻止复选框点击冒泡到 document
            checkbox.addEventListener('click', (e) => {
                e.stopPropagation();
            });
        });

        // 搜索过滤
        if (this.searchInput) {
            this.searchInput.addEventListener('input', (e) => {
                const input = e.target as HTMLInputElement;
                this.filterOptions(input.value);
            });

            // 阻止搜索框点击冒泡到 document
            this.searchInput.addEventListener('click', (e) => {
                e.stopPropagation();
            });
        }
    }

    // 切换下拉菜单显示状态
    private toggleDropdown(): void {
        if (!this.content || !this.trigger) return;

        if (this.content.style.display === 'none') {
            this.openDropdown();
        } else {
            this.closeDropdown();
        }
    }

    // 打开下拉菜单
    private openDropdown(): void {
        if (!this.content || !this.trigger) return;

        this.content.style.display = 'block';
        this.trigger.style.borderRadius = '4px 4px 0 0';
        const arrow = this.trigger.querySelector('.arrow') as HTMLElement;
        if (arrow) {
            arrow.style.transform = 'rotate(180deg)';
        }

        // 打开时自动聚焦搜索框
        if (this.searchInput) {
            setTimeout(() => {
                this.searchInput!.focus();
            }, 10);
        }
    }

    // 关闭下拉菜单
    private closeDropdown(): void {
        if (!this.content || !this.trigger) return;

        this.content.style.display = 'none';
        this.trigger.style.borderRadius = '4px';
        const arrow : HTMLElement | null = this.trigger.querySelector('.arrow') ;
        if (arrow) {
            arrow.style.transform = 'rotate(0)';
        }
    }

    // 更新选中值数组
    private updateSelectedValues(): void {
        this.selectedValues = this.checkboxes
            .filter(checkbox => checkbox.checked)
            .map(checkbox => checkbox.dataset.value || '');
    }

    // 更新选中状态显示
    private updateSelectedDisplay(): void {
        if (!this.trigger) return;

        const placeholder: HTMLElement | null = this.trigger.querySelector('.placeholder');
        const valueDisplay: HTMLElement | null  = this.trigger.querySelector('.selected-value');
        const countSpan: HTMLElement | null  = this.trigger.querySelector('.selected-count');

        if (!placeholder || !valueDisplay || !countSpan) return;

        // 单选模式下，显示选中项的文本
        if (this.config.singleSelect) {
            const selectedOption = this.checkboxes.find(checkbox => checkbox.checked);
            if (selectedOption) {
                valueDisplay.textContent = selectedOption.dataset.label || '';
                valueDisplay.style.display = 'inline';
                placeholder.style.display = 'none';
            } else {
                valueDisplay.style.display = 'none';
                placeholder.style.display = 'inline';
            }
            countSpan.style.display = 'none';
        }
        // 多选模式下，显示选中数量
        else {
            const count = this.selectedValues.length;

            countSpan.textContent = `${this.config.countTip}(${count})`;

            if (count > 0) {
                placeholder.style.display = 'none';
            } else {
                placeholder.style.display = 'inline';
            }
        }
    }

    // 过滤选项
    private filterOptions(query: string): void {
        query = query.toLowerCase();

        this.checkboxes.forEach(checkbox => {
            const label = checkbox.dataset.label?.toLowerCase() || '';
            const optionDiv = checkbox.parentElement;

            if (query === '' || label.includes(query)) {
                if (optionDiv) {
                    optionDiv.style.display = 'flex';
                }
            } else {
                if (optionDiv) {
                    optionDiv.style.display = 'none';
                }
            }
        });
    }

    // 获取选中值
    getSelectedValues(): string[] {
        return [...this.selectedValues];
    }

    // 设置选中值
    setSelectedValues(values: string[]): void {
        // 单选模式下只取第一个值
        if (this.config.singleSelect && values && values.length > 0) {
            this.selectedValues = [values[0]];
        } else {
            this.selectedValues = values || [];
        }

        this.checkboxes.forEach(checkbox => {
            checkbox.checked = this.selectedValues.includes(checkbox.dataset.value || '');

            // 更新选中状态样式
            const optionDiv = checkbox.parentElement;
            if (optionDiv) {
                optionDiv.style.backgroundColor = checkbox.checked ? '#e8f5e9' : '';
            }
        });

        this.updateSelectedDisplay();
    }

    // 获取DOM节点
    getElement(): HTMLDivElement | null {
        return this.container;
    }
}