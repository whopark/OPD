import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Clock, UserCheck, UserX, RefreshCw, ChevronRight } from "lucide-react";

interface Patient {
  id: string;
  name: string;
  waitingSince: Date;
  department: string;
  doctor: string;
  status: "waiting" | "in-progress" | "completed" | "cancelled";
  priority: "normal" | "urgent";
}

interface WaitingListProps {
  patients?: Patient[];
  onStatusChange?: (patientId: string, newStatus: Patient["status"]) => void;
  onRefresh?: () => void;
}

const WaitingList = ({
  patients = defaultPatients,
  onStatusChange = () => {},
  onRefresh = () => {},
}: WaitingListProps) => {
  const [activeTab, setActiveTab] = useState<string>("all");

  const filteredPatients =
    activeTab === "all"
      ? patients
      : patients.filter((patient) => {
          if (activeTab === "waiting") return patient.status === "waiting";
          if (activeTab === "in-progress")
            return patient.status === "in-progress";
          if (activeTab === "completed") return patient.status === "completed";
          return false;
        });

  const getWaitingTime = (waitingSince: Date) => {
    const now = new Date();
    const diffMs = now.getTime() - waitingSince.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const hours = Math.floor(diffMins / 60);
    const mins = diffMins % 60;

    if (hours > 0) {
      return `${hours}시간 ${mins}분`;
    }
    return `${mins}분`;
  };

  const getStatusColor = (status: Patient["status"]) => {
    switch (status) {
      case "waiting":
        return "bg-amber-500";
      case "in-progress":
        return "bg-blue-500";
      case "completed":
        return "bg-green-500";
      case "cancelled":
        return "bg-red-500";
      default:
        return "bg-gray-500";
    }
  };

  const getStatusBadge = (status: Patient["status"]) => {
    switch (status) {
      case "waiting":
        return (
          <Badge variant="outline" className="border-amber-500 text-amber-500">
            대기중
          </Badge>
        );
      case "in-progress":
        return (
          <Badge variant="outline" className="border-blue-500 text-blue-500">
            진료중
          </Badge>
        );
      case "completed":
        return (
          <Badge variant="outline" className="border-green-500 text-green-500">
            완료
          </Badge>
        );
      case "cancelled":
        return (
          <Badge variant="outline" className="border-red-500 text-red-500">
            취소
          </Badge>
        );
      default:
        return <Badge variant="outline">알 수 없음</Badge>;
    }
  };

  const handleStatusChange = (
    patientId: string,
    newStatus: Patient["status"],
  ) => {
    onStatusChange(patientId, newStatus);
  };

  return (
    <Card className="w-full h-full bg-white shadow-md">
      <CardHeader className="pb-2">
        <div className="flex justify-between items-center">
          <CardTitle className="text-lg font-bold">대기 환자 목록</CardTitle>
          <Button
            variant="ghost"
            size="sm"
            onClick={onRefresh}
            className="h-8 w-8 p-0"
          >
            <RefreshCw className="h-4 w-4" />
          </Button>
        </div>
        <Tabs
          defaultValue="all"
          className="w-full"
          onValueChange={setActiveTab}
        >
          <TabsList className="grid grid-cols-4 w-full">
            <TabsTrigger value="all">전체</TabsTrigger>
            <TabsTrigger value="waiting">대기중</TabsTrigger>
            <TabsTrigger value="in-progress">진료중</TabsTrigger>
            <TabsTrigger value="completed">완료</TabsTrigger>
          </TabsList>
        </Tabs>
      </CardHeader>
      <CardContent className="p-0">
        <ScrollArea className="h-[calc(100vh-200px)] px-4 pb-4">
          {filteredPatients.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-40 text-gray-400">
              <p>대기 환자가 없습니다</p>
            </div>
          ) : (
            <div className="space-y-3 mt-3">
              {filteredPatients.map((patient) => (
                <div
                  key={patient.id}
                  className="p-3 rounded-lg border border-gray-100 hover:border-gray-300 transition-all"
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-3">
                      <Avatar>
                        <AvatarImage
                          src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${patient.id}`}
                        />
                        <AvatarFallback>
                          {patient.name.substring(0, 2)}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="font-medium">{patient.name}</h3>
                          {patient.priority === "urgent" && (
                            <Badge variant="destructive" className="text-xs">
                              긴급
                            </Badge>
                          )}
                        </div>
                        <div className="flex items-center text-xs text-gray-500 gap-1">
                          <Clock className="h-3 w-3" />
                          <span>{getWaitingTime(patient.waitingSince)}</span>
                        </div>
                      </div>
                    </div>
                    {getStatusBadge(patient.status)}
                  </div>

                  <div className="text-sm text-gray-600 mb-3">
                    <div className="flex justify-between">
                      <span>진료과:</span>
                      <span className="font-medium">{patient.department}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>담당의:</span>
                      <span className="font-medium">{patient.doctor}</span>
                    </div>
                  </div>

                  <div className="flex justify-end gap-2">
                    {patient.status === "waiting" && (
                      <>
                        <Button
                          variant="outline"
                          size="sm"
                          className="h-8 text-xs"
                          onClick={() =>
                            handleStatusChange(patient.id, "in-progress")
                          }
                        >
                          <UserCheck className="h-3 w-3 mr-1" />
                          진료 시작
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          className="h-8 text-xs border-red-200 text-red-500 hover:text-red-600 hover:bg-red-50"
                          onClick={() =>
                            handleStatusChange(patient.id, "cancelled")
                          }
                        >
                          <UserX className="h-3 w-3 mr-1" />
                          취소
                        </Button>
                      </>
                    )}
                    {patient.status === "in-progress" && (
                      <Button
                        variant="outline"
                        size="sm"
                        className="h-8 text-xs border-green-200 text-green-600 hover:bg-green-50"
                        onClick={() =>
                          handleStatusChange(patient.id, "completed")
                        }
                      >
                        <ChevronRight className="h-3 w-3 mr-1" />
                        진료 완료
                      </Button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </ScrollArea>
      </CardContent>
    </Card>
  );
};

// Default mock data
const defaultPatients: Patient[] = [
  {
    id: "1",
    name: "김영희",
    waitingSince: new Date(Date.now() - 45 * 60000), // 45 minutes ago
    department: "내과",
    doctor: "이태호 의사",
    status: "waiting",
    priority: "normal",
  },
  {
    id: "2",
    name: "박철수",
    waitingSince: new Date(Date.now() - 30 * 60000), // 30 minutes ago
    department: "정형외과",
    doctor: "김지원 의사",
    status: "in-progress",
    priority: "normal",
  },
  {
    id: "3",
    name: "이민지",
    waitingSince: new Date(Date.now() - 15 * 60000), // 15 minutes ago
    department: "소아과",
    doctor: "박성민 의사",
    status: "waiting",
    priority: "urgent",
  },
  {
    id: "4",
    name: "정현우",
    waitingSince: new Date(Date.now() - 60 * 60000), // 60 minutes ago
    department: "피부과",
    doctor: "최수진 의사",
    status: "completed",
    priority: "normal",
  },
  {
    id: "5",
    name: "송지은",
    waitingSince: new Date(Date.now() - 20 * 60000), // 20 minutes ago
    department: "이비인후과",
    doctor: "강동훈 의사",
    status: "waiting",
    priority: "normal",
  },
  {
    id: "6",
    name: "홍길동",
    waitingSince: new Date(Date.now() - 10 * 60000), // 10 minutes ago
    department: "안과",
    doctor: "윤미라 의사",
    status: "waiting",
    priority: "normal",
  },
];

export default WaitingList;
