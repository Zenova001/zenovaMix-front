import React, { useMemo, useRef, useState, useCallback } from 'react';
import { Select, Spin, Typography } from 'antd';
import type { SelectProps } from 'antd';
import debounce from 'lodash/debounce';
import { CommonPageInfoApiRequestDTO } from '../../../assets/scripts/common/alova/alovaProcessCommonFunction';

const { Text } = Typography;

export interface DebounceSelectProps<ValueType = any>
    extends Omit<SelectProps<ValueType | ValueType[]>, 'options' | 'children'> {
    searchOptionsMethod: (search: CommonPageInfoApiRequestDTO) => Promise<ValueType[]>;
    searchInvolvedFields: string[];
    debounceTimeout?: number;
    pageSize?: number;
    customOptionRender?: ((oriOption: ValueType, info: {
        index: number
    }) => React.ReactNode) | undefined
}

export function DebounceSelect<
    ValueType extends {
        id?: number;
        objectName?: string; // 自定义对象（CustomObject）名称
        dataName?: string; // 自定义对象实例（CoBaseInstance）名称
        processTemplateName?: string; // 流程模板（ApprovalProcessTemplate）名称
        processName?: string; // 流程实例（ApprovalProcessInstance）名称
    } = any,
>({
      searchOptionsMethod,
      searchInvolvedFields,
      customOptionRender,
      debounceTimeout = 300,
      pageSize = 2,
      ...props
  }: DebounceSelectProps<ValueType>) {
    // 加载状态
    const [fetching, setFetching] = useState(false);
    const [loadingMore, setLoadingMore] = useState(false);

    // 数据状态
    const [options, setOptions] = useState<ValueType[]>([]);
    const [page, setPage] = useState(1);
    const [hasMore, setHasMore] = useState(true);
    const [currentSearch, setCurrentSearch] = useState('');

    // 用于处理并发请求的引用
    const fetchRef = useRef(0);

    // 构建请求参数
    const buildRequestParams = useCallback((search: string, currentPage: number) => {
        return {
            page: currentPage,
            size: pageSize,
            filterConditions:
                searchInvolvedFields?.length>0&&search!=='' ?
                searchInvolvedFields.map(field => ({
                    "field": field,
                    "condition": 'LIKE',
                    "logicalConnectionWord": "OR",
                    "value": `%${search}%`
                })): [
                    {
                        "condition": "=",
                        "field": "1",
                        "logicalConnectionWord": "AND",
                        "value": "1"
                    }
                ]
            ,
        } as unknown as CommonPageInfoApiRequestDTO;
    }, [pageSize, searchInvolvedFields]);

    // 加载选项（支持初始加载和搜索）
    const loadOptions = useCallback((value: any) => {
        fetchRef.current += 1;
        const fetchId = fetchRef.current;
        const searchValue = typeof value === 'string' ? value : value?.search || '';

        // 重置分页状态
        setPage(1);
        setHasMore(true);
        setOptions([]);
        setCurrentSearch(searchValue);
        setFetching(true);

        const requestParams = buildRequestParams(searchValue, 1);

        searchOptionsMethod(requestParams).then((newOptions) => {
            if (fetchId !== fetchRef.current) {
                return;
            }

            setOptions(newOptions);
            setHasMore(newOptions.length === pageSize);
            setFetching(false);
        }).catch(() => {
            if (fetchId === fetchRef.current) {
                setFetching(false);
            }
        });
    }, [searchOptionsMethod, buildRequestParams, pageSize]);

    // 防抖搜索
    const debounceFetcher = useMemo(() => {
        return debounce(loadOptions, debounceTimeout);
    }, [loadOptions, debounceTimeout]);

    // 加载更多数据
    const loadMore = useCallback(() => {
        if (fetching || loadingMore || !hasMore) {
            return;
        }

        const nextPage = page + 1;
        setLoadingMore(true);

        const requestParams = buildRequestParams(currentSearch, nextPage);

        searchOptionsMethod(requestParams).then((newOptions) => {
            setOptions(prevOptions => [...prevOptions, ...newOptions]);
            setPage(nextPage);
            setHasMore(newOptions.length === pageSize);
            setLoadingMore(false);
        }).catch(() => {
            setLoadingMore(false);
        });
    }, [fetching, loadingMore, hasMore, page, currentSearch, searchOptionsMethod, buildRequestParams, pageSize]);

    // 处理滚动事件
    const handlePopupScroll = useCallback((event: React.UIEvent<HTMLDivElement>) => {
        const target = event.target as HTMLDivElement;
        const { scrollTop, scrollHeight, clientHeight } = target;

        // 当滚动到底部附近（50px范围内）时加载更多
        if (scrollHeight - scrollTop - clientHeight < 50) {
            loadMore();
        }
    }, [loadMore]);

    // 渲染底部内容
    const renderFooter = () => {
        if (!hasMore && options.length > 0) {
            return <Text type="secondary" style={{ display: 'block', textAlign: 'center', padding: '8px 0' }}>
                已加载全部数据
            </Text>;
        }

        if (loadingMore) {
            return <div style={{ display: 'flex', justifyContent: 'center', padding: '8px 0' }}>
                <Spin size="small" />
            </div>;
        }

        return null;
    };

    return (
        <Select
            labelInValue
            // showSearch={{ filterOption: false, onSearch: debounceFetcher }}
            showSearch={true}
            onSearch={debounceFetcher}
            notFoundContent={fetching ? <Spin size="small" /> : 'No results found'}
            {...props}
            options={options}
            onPopupScroll={handlePopupScroll}
            dropdownRender={(menu) => (
                <>
                    {menu}
                    {renderFooter()}
                </>
            )}
            optionRender={(option, info) => {
                return  (
                    <div>
                        <Text>{info.index}</Text>
                        {/*<Text type="secondary">{option?.data?.objectName}</Text>*/}
                    </div>
                );
                // return customOptionRender?.(option as unknown as ValueType, info);
            }}
        />
    );
}