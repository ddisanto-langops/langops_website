"use client";

import styles from "@/app/lib/filter.module.css";
import { useRouter, usePathname, useSearchParams } from "next/navigation";
import { useState, useEffect } from "react";
import { ComboBox, ComboBoxItem } from "../ui/components/Dropdown/ComboBox";
import { DateRangePicker } from "../ui/components/DateRangePicker/DateRangePicker";
import { SearchField } from "@/app/ui/components/SearchField/SearchField"
import { supportedLanguageEnum, groupDisplayNames, productCodeEnum, statusEnum } from "./enums";
import { GetProductFilters } from "./types";
import { parseDate, type CalendarDate } from "@internationalized/date";
import { type RangeValue, type Key } from "react-aria-components";
import { buildQuery } from "./functions";
import ISO6391 from "iso-639-1";

export function Filter() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  // list of pages where certain filters are unavailable
  const restrictFilters = ['/statistics']
  const disabled = restrictFilters.includes(pathname)

  const [draftQuery, setDraftQuery] = useState<GetProductFilters>(() => ({
    targetLanguages: searchParams.getAll("targetLanguages"),
    productCodes: searchParams.getAll("productCodes"),
    mediaGroups: searchParams.getAll("mediaGroups"),
    status: searchParams.getAll("status"),
    dateFrom: searchParams.get("dateFrom") ?? undefined,
    dateTo: searchParams.get("dateTo") ?? undefined,
  }));

  const [dateRange, setDateRange] = useState<RangeValue<CalendarDate> | null>(() => {
    const from = searchParams.get("dateFrom");
    const to = searchParams.get("dateTo");
    if (from && to) {
      return { start: parseDate(from), end: parseDate(to) };
    }
    return null;
  });

  // Set default dates in the browser only, then sync them to the URL once
  useEffect(() => {
    const fromUrl = searchParams.get("dateFrom");
    const toUrl = searchParams.get("dateTo");

    if (fromUrl && toUrl) {
      setDateRange({ start: parseDate(fromUrl), end: parseDate(toUrl) })
      setDraftQuery((prev) => ({
        ...prev,
        dateFrom: fromUrl,
        dateTo: toUrl,
      }))
      return

    } else {
      const today = new Date()
      const getDateFrom = () => {
        if (pathname.startsWith("/products")) {
          return undefined
        } else {
          return `${today.getFullYear()}-01-01`
        }
      }
      const getDateTo = () => {
        if (pathname.startsWith("/products")) {
          return undefined
        } else {
          return today.toISOString().slice(0, 10)
        }
      }
      const dateFrom = getDateFrom()
      const dateTo = getDateTo()
      
      if (dateFrom && dateTo) {
        setDateRange({
          start: parseDate(dateFrom),
          end: parseDate(dateTo)
        })
        const nextParams = new URLSearchParams(searchParams.toString())
        nextParams.set("dateFrom", dateFrom)
        nextParams.set("dateTo", dateTo)
        router.replace(`${pathname}?${nextParams.toString()}`)
      }
      

      setDraftQuery((prev) => ({
        ...prev,
        dateFrom,
        dateTo,
      }))
    }
  }, [searchParams, pathname, router]);

  const handleLanguageFilter = (values: Key[]) => {
    const languages = values.map((key) => key.toString());
    setDraftQuery((prev) => ({
      ...prev,
      targetLanguages: languages
    }));
  };

  const handleProductFilter = (values: Key[]) => {
    const codes = values.map((key) => key.toString());
    setDraftQuery((prev) => ({
      ...prev,
      productCodes: codes
    }));
  };

  const handleMediaGroups = (values: Key[]) => {
    const groups = values.map((key) => key.toString())
    setDraftQuery((prev) => ({
      ...prev,
      mediaGroups: groups
    }))
  };

  const handleStatusFilter = (values: Key[]) => {
    const statuses = values.map((key) => key.toString());
    setDraftQuery((prev) => ({
      ...prev,
      status: statuses
    }));
  };

  const handleDateRange = (value: RangeValue<CalendarDate> | null) => {
    setDateRange(value);
    setDraftQuery((prev) => ({
      ...prev,
      dateFrom: value?.start.toString(),
      dateTo: value?.end.toString(),
    }));
  };

  const handleSearch = (value: string) => {
    setDraftQuery((prev) => ({
      ...prev,
      search: value
    }))
  }

  const handleApply = () => {
    const filters: GetProductFilters = {
      targetLanguages: draftQuery?.targetLanguages,
      productCodes: draftQuery?.productCodes,
      dateFrom: draftQuery?.dateFrom,
      dateTo: draftQuery?.dateTo,
      mediaGroups: draftQuery?.mediaGroups,
      status: draftQuery?.status,
      search: draftQuery?.search
    };
    const query = buildQuery(filters);
    router.push(query ? `${pathname}?${query}` : pathname);
  };

  const handleReset = () => {
    const today = new Date()
    if (pathname.includes("/products")) {
      setDraftQuery({})
      router.push("/products")
    } else {
      const dateFrom = `${today.getFullYear()}-01-01`;
      const dateTo = today.toISOString().slice(0, 10);
      setDraftQuery({
        targetLanguages: [],
        productCodes: [],
        mediaGroups: [],
        status: [],
        search: "",
        dateFrom: dateFrom,
        dateTo: dateTo
      })
      const query = buildQuery({ dateFrom, dateTo });
      router.push(`${pathname}?${query}`);
    }
  }
  

  return (
    <div className="flex flex-col justify-self-center w-auto h-auto gap-6 border border-amber-200 rounded-lg p-4">
      <div className="flex flex-row justify-self-center gap-6">
        <ComboBox
          className={styles.dropdown}
          selectionMode="multiple"
          placeholder="Search languages..."
          aria-label="languages"
          value={draftQuery?.targetLanguages ?? []}
          onChange={handleLanguageFilter}
        >
          {supportedLanguageEnum.map((language) => (
            <ComboBoxItem key={language} id={ISO6391.getCode(language)}>
              {language}
            </ComboBoxItem>
          ))}
        </ComboBox>

        <ComboBox
          className={styles.dropdown}
          selectionMode="multiple"
          placeholder="Search products..."
          aria-label="product codes"
          value={draftQuery?.productCodes ?? []}
          onChange={handleProductFilter}
        >
          {productCodeEnum.map((code) => (
            <ComboBoxItem key={code} id={code}>
              {code}
            </ComboBoxItem>
          ))}
        </ComboBox>

        <ComboBox
          className={styles.dropdown}
          selectionMode="multiple"
          placeholder="Search media groups..."
          aria-label="media groups"
          value={draftQuery?.mediaGroups ?? []}
          onChange={handleMediaGroups}
        >
          {Object.entries(groupDisplayNames).map((item) => {
            return (
              <ComboBoxItem key={item[0]} id={item[0]}>
                {item[1]}
              </ComboBoxItem>
            )
          })}
        </ComboBox>
      </div>
      <div className={styles.selectorsDiv}>

         <ComboBox
          isDisabled={disabled}
          className={styles.dropdown}
          selectionMode="multiple"
          placeholder="Search statuses..."
          aria-label="statuses"
          value={draftQuery?.status ?? []}
          onChange={handleStatusFilter}
        >
          {statusEnum.map((status) => (
            <ComboBoxItem key={status} id={status.toLowerCase()}>
              {status}
            </ComboBoxItem>
          ))}
        </ComboBox>

        <SearchField
          isDisabled={disabled} 
          aria-label="search"
          placeholder="Title or localized title..."
          value={draftQuery?.search ?? ""}
          onChange={handleSearch}
        >
        </SearchField>

        <DateRangePicker
          aria-label="date range"
          value={dateRange ?? null}
          onChange={handleDateRange}
        />
      </div>

      <div className="flex flex-row gap-6 justify-center p-4">
        <button
          type="button"
          className="bg-blue-500 hover:bg-blue-600 h-auto w-auto p-2 rounded-md text-white font-bold cursor-pointer"
          onClick={handleApply}
        >
          Apply
        </button>
        <button
          type="button"
          className="bg-red-600 hover:bg-red-700 h-auto w-auto p-2 rounded-md text-white font-bold cursor-pointer"
          onClick={handleReset}
        >
          Reset
        </button>
      </div>
    </div>
  );
}