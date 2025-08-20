import React, { useState } from "react";
import { Search, X, ChevronDown, Filter } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table";
import { Badge } from "./ui/badge";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";
import { Checkbox } from "./ui/checkbox";
import { Label } from "./ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";

interface Patient {
  id: string;
  name: string;
  dateOfBirth: string;
  phoneNumber: string;
  lastVisit: string;
  insuranceType: string;
}

interface PatientSearchProps {
  onSelectPatient?: (patient: Patient) => void;
}

const PatientSearch = ({ onSelectPatient = () => {} }: PatientSearchProps) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [filters, setFilters] = useState({
    dateRange: "all",
    insuranceType: "all",
  });
  const [showFilters, setShowFilters] = useState(false);

  // Mock data for demonstration
  const mockPatients: Patient[] = [
    {
      id: "P001",
      name: "김영희",
      dateOfBirth: "1985-03-15",
      phoneNumber: "010-1234-5678",
      lastVisit: "2023-05-10",
      insuranceType: "국민건강보험",
    },
    {
      id: "P002",
      name: "이철수",
      dateOfBirth: "1976-11-22",
      phoneNumber: "010-9876-5432",
      lastVisit: "2023-06-05",
      insuranceType: "의료급여",
    },
    {
      id: "P003",
      name: "박지민",
      dateOfBirth: "1990-07-08",
      phoneNumber: "010-5555-7777",
      lastVisit: "2023-06-15",
      insuranceType: "국민건강보험",
    },
    {
      id: "P004",
      name: "정민수",
      dateOfBirth: "1965-12-03",
      phoneNumber: "010-2222-3333",
      lastVisit: "2023-06-20",
      insuranceType: "자동차보험",
    },
    {
      id: "P005",
      name: "최수진",
      dateOfBirth: "1982-09-17",
      phoneNumber: "010-8888-9999",
      lastVisit: "2023-06-22",
      insuranceType: "국민건강보험",
    },
  ];

  // Filter patients based on search query
  const filteredPatients = mockPatients.filter((patient) => {
    const matchesSearch =
      patient.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      patient.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      patient.phoneNumber.includes(searchQuery);

    const matchesInsurance =
      filters.insuranceType === "all" ||
      patient.insuranceType === filters.insuranceType;

    return matchesSearch && matchesInsurance;
  });

  const clearSearch = () => {
    setSearchQuery("");
  };

  const handleSelectPatient = (patient: Patient) => {
    onSelectPatient(patient);
  };

  return (
    <Card className="w-full bg-white">
      <CardHeader className="pb-3">
        <CardTitle className="text-xl font-bold">환자 검색</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-500" />
              <Input
                placeholder="환자 이름, ID 또는 전화번호로 검색"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
              {searchQuery && (
                <button
                  onClick={clearSearch}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
            <Popover>
              <PopoverTrigger asChild>
                <Button variant="outline" className="flex items-center gap-1">
                  <Filter className="h-4 w-4" />
                  필터
                  <ChevronDown className="h-4 w-4" />
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-80">
                <div className="grid gap-4">
                  <div className="space-y-2">
                    <h4 className="font-medium">보험 유형</h4>
                    <Select
                      value={filters.insuranceType}
                      onValueChange={(value) =>
                        setFilters({ ...filters, insuranceType: value })
                      }
                    >
                      <SelectTrigger className="w-full">
                        <SelectValue placeholder="보험 유형 선택" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">전체</SelectItem>
                        <SelectItem value="국민건강보험">
                          국민건강보험
                        </SelectItem>
                        <SelectItem value="의료급여">의료급여</SelectItem>
                        <SelectItem value="자동차보험">자동차보험</SelectItem>
                        <SelectItem value="산재보험">산재보험</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <h4 className="font-medium">방문 기간</h4>
                    <Select
                      value={filters.dateRange}
                      onValueChange={(value) =>
                        setFilters({ ...filters, dateRange: value })
                      }
                    >
                      <SelectTrigger className="w-full">
                        <SelectValue placeholder="방문 기간 선택" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">전체 기간</SelectItem>
                        <SelectItem value="1month">최근 1개월</SelectItem>
                        <SelectItem value="3months">최근 3개월</SelectItem>
                        <SelectItem value="6months">최근 6개월</SelectItem>
                        <SelectItem value="1year">최근 1년</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </PopoverContent>
            </Popover>
          </div>

          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>환자 ID</TableHead>
                  <TableHead>이름</TableHead>
                  <TableHead>생년월일</TableHead>
                  <TableHead>연락처</TableHead>
                  <TableHead>최근 방문일</TableHead>
                  <TableHead>보험 유형</TableHead>
                  <TableHead>액션</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredPatients.length > 0 ? (
                  filteredPatients.map((patient) => (
                    <TableRow key={patient.id}>
                      <TableCell>{patient.id}</TableCell>
                      <TableCell className="font-medium">
                        {patient.name}
                      </TableCell>
                      <TableCell>{patient.dateOfBirth}</TableCell>
                      <TableCell>{patient.phoneNumber}</TableCell>
                      <TableCell>{patient.lastVisit}</TableCell>
                      <TableCell>
                        <Badge variant="outline">{patient.insuranceType}</Badge>
                      </TableCell>
                      <TableCell>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleSelectPatient(patient)}
                        >
                          선택
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={7} className="text-center py-4">
                      검색 결과가 없습니다.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default PatientSearch;
