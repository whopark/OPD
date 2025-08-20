import React, { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Checkbox } from "@/components/ui/checkbox";
import { Progress } from "@/components/ui/progress";
import { ArrowLeft, ArrowRight, Save, UserPlus } from "lucide-react";

interface PatientRegistrationFormProps {
  existingPatient?: PatientData;
  onSubmit?: (data: PatientData) => void;
  onCancel?: () => void;
}

interface PatientData {
  id?: string;
  personalInfo: {
    name: string;
    dateOfBirth: string;
    gender: string;
    phoneNumber: string;
    address: string;
    email: string;
  };
  insuranceInfo: {
    insuranceType: string;
    policyNumber: string;
    insuranceProvider: string;
    coverageDetails: string;
    isDependent: boolean;
  };
  medicalInfo: {
    department: string;
    doctor: string;
    visitReason: string;
    isFirstVisit: boolean;
    hasAllergies: boolean;
    allergies: string;
  };
}

const PatientRegistrationForm: React.FC<PatientRegistrationFormProps> = ({
  existingPatient,
  onSubmit,
  onCancel,
}) => {
  const [activeTab, setActiveTab] = useState("personal");
  const [progress, setProgress] = useState(33);

  const defaultPatientData: PatientData = {
    personalInfo: {
      name: "",
      dateOfBirth: "",
      gender: "",
      phoneNumber: "",
      address: "",
      email: "",
    },
    insuranceInfo: {
      insuranceType: "",
      policyNumber: "",
      insuranceProvider: "",
      coverageDetails: "",
      isDependent: false,
    },
    medicalInfo: {
      department: "",
      doctor: "",
      visitReason: "",
      isFirstVisit: true,
      hasAllergies: false,
      allergies: "",
    },
  };

  const [patientData, setPatientData] = useState<PatientData>(
    existingPatient || defaultPatientData,
  );

  const handleTabChange = (value: string) => {
    setActiveTab(value);
    if (value === "personal") setProgress(33);
    else if (value === "insurance") setProgress(66);
    else if (value === "medical") setProgress(100);
  };

  const handlePersonalInfoChange = (field: string, value: string) => {
    setPatientData({
      ...patientData,
      personalInfo: {
        ...patientData.personalInfo,
        [field]: value,
      },
    });
  };

  const handleInsuranceInfoChange = (
    field: string,
    value: string | boolean,
  ) => {
    setPatientData({
      ...patientData,
      insuranceInfo: {
        ...patientData.insuranceInfo,
        [field]: value,
      },
    });
  };

  const handleMedicalInfoChange = (field: string, value: string | boolean) => {
    setPatientData({
      ...patientData,
      medicalInfo: {
        ...patientData.medicalInfo,
        [field]: value,
      },
    });
  };

  const handleSubmit = () => {
    if (onSubmit) {
      onSubmit(patientData);
    }
  };

  const handleNext = () => {
    if (activeTab === "personal") handleTabChange("insurance");
    else if (activeTab === "insurance") handleTabChange("medical");
  };

  const handlePrevious = () => {
    if (activeTab === "insurance") handleTabChange("personal");
    else if (activeTab === "medical") handleTabChange("insurance");
  };

  return (
    <div className="w-full max-w-4xl mx-auto bg-white p-4 rounded-lg shadow-md">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-center mb-2">
          {existingPatient ? "환자 정보 수정" : "신규 환자 등록"}
        </h2>
        <Progress value={progress} className="h-2 mb-2" />
      </div>

      <Tabs
        value={activeTab}
        onValueChange={handleTabChange}
        className="w-full"
      >
        <TabsList className="grid grid-cols-3 mb-8">
          <TabsTrigger value="personal" className="text-sm sm:text-base">
            기본 정보
          </TabsTrigger>
          <TabsTrigger value="insurance" className="text-sm sm:text-base">
            보험 정보
          </TabsTrigger>
          <TabsTrigger value="medical" className="text-sm sm:text-base">
            진료 정보
          </TabsTrigger>
        </TabsList>

        <TabsContent value="personal">
          <Card>
            <CardHeader>
              <CardTitle>환자 기본 정보</CardTitle>
              <CardDescription>
                환자의 개인 정보를 입력해주세요.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name">이름 *</Label>
                  <Input
                    id="name"
                    value={patientData.personalInfo.name}
                    onChange={(e) =>
                      handlePersonalInfoChange("name", e.target.value)
                    }
                    placeholder="홍길동"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="dateOfBirth">생년월일 *</Label>
                  <Input
                    id="dateOfBirth"
                    type="date"
                    value={patientData.personalInfo.dateOfBirth}
                    onChange={(e) =>
                      handlePersonalInfoChange("dateOfBirth", e.target.value)
                    }
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="gender">성별 *</Label>
                <RadioGroup
                  value={patientData.personalInfo.gender}
                  onValueChange={(value) =>
                    handlePersonalInfoChange("gender", value)
                  }
                  className="flex space-x-4"
                >
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="male" id="male" />
                    <Label htmlFor="male">남성</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="female" id="female" />
                    <Label htmlFor="female">여성</Label>
                  </div>
                </RadioGroup>
              </div>

              <div className="space-y-2">
                <Label htmlFor="phoneNumber">연락처 *</Label>
                <Input
                  id="phoneNumber"
                  value={patientData.personalInfo.phoneNumber}
                  onChange={(e) =>
                    handlePersonalInfoChange("phoneNumber", e.target.value)
                  }
                  placeholder="010-1234-5678"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="address">주소</Label>
                <Input
                  id="address"
                  value={patientData.personalInfo.address}
                  onChange={(e) =>
                    handlePersonalInfoChange("address", e.target.value)
                  }
                  placeholder="서울시 강남구..."
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">이메일</Label>
                <Input
                  id="email"
                  type="email"
                  value={patientData.personalInfo.email}
                  onChange={(e) =>
                    handlePersonalInfoChange("email", e.target.value)
                  }
                  placeholder="example@email.com"
                />
              </div>
            </CardContent>
            <CardFooter className="flex justify-between">
              <Button variant="outline" onClick={onCancel}>
                취소
              </Button>
              <Button onClick={handleNext}>
                다음 <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </CardFooter>
          </Card>
        </TabsContent>

        <TabsContent value="insurance">
          <Card>
            <CardHeader>
              <CardTitle>보험 정보</CardTitle>
              <CardDescription>
                환자의 보험 정보를 입력해주세요.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="insuranceType">보험 유형 *</Label>
                <Select
                  value={patientData.insuranceInfo.insuranceType}
                  onValueChange={(value) =>
                    handleInsuranceInfoChange("insuranceType", value)
                  }
                >
                  <SelectTrigger>
                    <SelectValue placeholder="보험 유형 선택" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="national">국민건강보험</SelectItem>
                    <SelectItem value="medical">의료급여</SelectItem>
                    <SelectItem value="private">민간보험</SelectItem>
                    <SelectItem value="industrial">산재보험</SelectItem>
                    <SelectItem value="none">보험 없음</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="policyNumber">보험증 번호</Label>
                <Input
                  id="policyNumber"
                  value={patientData.insuranceInfo.policyNumber}
                  onChange={(e) =>
                    handleInsuranceInfoChange("policyNumber", e.target.value)
                  }
                  placeholder="보험증 번호 입력"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="insuranceProvider">보험 제공자</Label>
                <Input
                  id="insuranceProvider"
                  value={patientData.insuranceInfo.insuranceProvider}
                  onChange={(e) =>
                    handleInsuranceInfoChange(
                      "insuranceProvider",
                      e.target.value,
                    )
                  }
                  placeholder="보험사명 입력"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="coverageDetails">보장 내용</Label>
                <Input
                  id="coverageDetails"
                  value={patientData.insuranceInfo.coverageDetails}
                  onChange={(e) =>
                    handleInsuranceInfoChange("coverageDetails", e.target.value)
                  }
                  placeholder="보장 내용 입력"
                />
              </div>

              <div className="flex items-center space-x-2">
                <Checkbox
                  id="isDependent"
                  checked={patientData.insuranceInfo.isDependent}
                  onCheckedChange={(checked) =>
                    handleInsuranceInfoChange("isDependent", checked === true)
                  }
                />
                <Label htmlFor="isDependent">피부양자 여부</Label>
              </div>
            </CardContent>
            <CardFooter className="flex justify-between">
              <Button variant="outline" onClick={handlePrevious}>
                <ArrowLeft className="mr-2 h-4 w-4" /> 이전
              </Button>
              <Button onClick={handleNext}>
                다음 <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </CardFooter>
          </Card>
        </TabsContent>

        <TabsContent value="medical">
          <Card>
            <CardHeader>
              <CardTitle>진료 정보</CardTitle>
              <CardDescription>진료 관련 정보를 입력해주세요.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="department">진료과 *</Label>
                <Select
                  value={patientData.medicalInfo.department}
                  onValueChange={(value) =>
                    handleMedicalInfoChange("department", value)
                  }
                >
                  <SelectTrigger>
                    <SelectValue placeholder="진료과 선택" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="internal">내과</SelectItem>
                    <SelectItem value="surgery">외과</SelectItem>
                    <SelectItem value="orthopedics">정형외과</SelectItem>
                    <SelectItem value="neurology">신경과</SelectItem>
                    <SelectItem value="pediatrics">소아과</SelectItem>
                    <SelectItem value="obgyn">산부인과</SelectItem>
                    <SelectItem value="dermatology">피부과</SelectItem>
                    <SelectItem value="ophthalmology">안과</SelectItem>
                    <SelectItem value="ent">이비인후과</SelectItem>
                    <SelectItem value="dentistry">치과</SelectItem>
                    <SelectItem value="psychiatry">정신건강의학과</SelectItem>
                    <SelectItem value="urology">비뇨기과</SelectItem>
                    <SelectItem value="rehabilitation">재활의학과</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="doctor">담당 의사 *</Label>
                <Select
                  value={patientData.medicalInfo.doctor}
                  onValueChange={(value) =>
                    handleMedicalInfoChange("doctor", value)
                  }
                >
                  <SelectTrigger>
                    <SelectValue placeholder="담당 의사 선택" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="doctor1">김의사</SelectItem>
                    <SelectItem value="doctor2">이의사</SelectItem>
                    <SelectItem value="doctor3">박의사</SelectItem>
                    <SelectItem value="doctor4">최의사</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="visitReason">방문 이유</Label>
                <Input
                  id="visitReason"
                  value={patientData.medicalInfo.visitReason}
                  onChange={(e) =>
                    handleMedicalInfoChange("visitReason", e.target.value)
                  }
                  placeholder="방문 이유 입력"
                />
              </div>

              <div className="flex items-center space-x-2">
                <Checkbox
                  id="isFirstVisit"
                  checked={patientData.medicalInfo.isFirstVisit}
                  onCheckedChange={(checked) =>
                    handleMedicalInfoChange("isFirstVisit", checked === true)
                  }
                />
                <Label htmlFor="isFirstVisit">초진 여부</Label>
              </div>

              <div className="flex items-center space-x-2">
                <Checkbox
                  id="hasAllergies"
                  checked={patientData.medicalInfo.hasAllergies}
                  onCheckedChange={(checked) =>
                    handleMedicalInfoChange("hasAllergies", checked === true)
                  }
                />
                <Label htmlFor="hasAllergies">알레르기 여부</Label>
              </div>

              {patientData.medicalInfo.hasAllergies && (
                <div className="space-y-2">
                  <Label htmlFor="allergies">알레르기 정보</Label>
                  <Input
                    id="allergies"
                    value={patientData.medicalInfo.allergies}
                    onChange={(e) =>
                      handleMedicalInfoChange("allergies", e.target.value)
                    }
                    placeholder="알레르기 정보 입력"
                  />
                </div>
              )}
            </CardContent>
            <CardFooter className="flex justify-between">
              <Button variant="outline" onClick={handlePrevious}>
                <ArrowLeft className="mr-2 h-4 w-4" /> 이전
              </Button>
              <Button onClick={handleSubmit}>
                <Save className="mr-2 h-4 w-4" /> 저장
              </Button>
            </CardFooter>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default PatientRegistrationForm;
