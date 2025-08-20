import React, { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Bell, LogOut, Menu, Search, UserPlus } from "lucide-react";
import PatientSearch from "./PatientSearch";
import PatientRegistrationForm from "./PatientRegistrationForm";
import WaitingList from "./WaitingList";

const Home = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [activeTab, setActiveTab] = useState("search");

  // Mock data for staff info
  const staffInfo = {
    name: "김의사",
    role: "접수 담당자",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=staff123",
  };

  // Mock data for hospital info
  const hospitalInfo = {
    name: "서울 종합병원",
    logo: "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?w=100&q=80",
  };

  return (
    <div className="flex h-screen bg-background">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 h-16 border-b bg-background z-10 flex items-center justify-between px-4">
        <div className="flex items-center">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          >
            <Menu className="h-5 w-5" />
          </Button>
          <div className="flex items-center ml-4">
            <img
              src={hospitalInfo.logo}
              alt="Hospital Logo"
              className="h-8 w-8 rounded-full mr-2"
            />
            <h1 className="text-xl font-bold">{hospitalInfo.name}</h1>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon">
            <Bell className="h-5 w-5" />
          </Button>
          <div className="flex items-center gap-2">
            <Avatar>
              <AvatarImage src={staffInfo.avatar} alt={staffInfo.name} />
              <AvatarFallback>{staffInfo.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <div className="hidden md:block">
              <p className="text-sm font-medium">{staffInfo.name}</p>
              <p className="text-xs text-muted-foreground">{staffInfo.role}</p>
            </div>
          </div>
          <Button variant="ghost" size="icon">
            <LogOut className="h-5 w-5" />
          </Button>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex w-full mt-16">
        {/* Sidebar - Waiting List */}
        <aside
          className={`${isSidebarOpen ? "w-80" : "w-0 -ml-4"} transition-all duration-300 border-r bg-background overflow-hidden`}
        >
          <div className="p-4">
            <h2 className="text-lg font-semibold mb-4">대기 환자 목록</h2>
            <WaitingList />
          </div>
        </aside>

        {/* Main Content Area */}
        <main className="flex-1 p-6 overflow-auto">
          <Card className="mb-6">
            <CardHeader className="pb-2">
              <CardTitle>외래 환자 접수 시스템</CardTitle>
            </CardHeader>
            <CardContent>
              <Tabs
                value={activeTab}
                onValueChange={setActiveTab}
                className="w-full"
              >
                <TabsList className="grid w-full grid-cols-2 mb-6">
                  <TabsTrigger
                    value="search"
                    className="flex items-center gap-2"
                  >
                    <Search className="h-4 w-4" />
                    환자 검색
                  </TabsTrigger>
                  <TabsTrigger
                    value="register"
                    className="flex items-center gap-2"
                  >
                    <UserPlus className="h-4 w-4" />
                    신규 환자 등록
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="search" className="space-y-4">
                  <PatientSearch />
                </TabsContent>

                <TabsContent value="register" className="space-y-4">
                  <PatientRegistrationForm />
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>

          {/* Dashboard Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">
                  오늘 접수 환자
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-2xl font-bold">42</p>
                <p className="text-xs text-muted-foreground">어제 대비 +12%</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">
                  평균 대기 시간
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-2xl font-bold">24분</p>
                <p className="text-xs text-muted-foreground">어제 대비 -5분</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">
                  현재 대기 환자
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-2xl font-bold">15</p>
                <p className="text-xs text-muted-foreground">최대 대기: 45분</p>
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Home;
