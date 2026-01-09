import React, { useState } from 'react';
import { Download } from 'lucide-react';

export default function InterfaceSpecForm() {
  const [formData, setFormData] = useState({
    // 기본 정보
    interfaceId: '',
    interfaceName: '',
    description: '',
    sendSystem: '',
    receiveSystem: '',
    interfaceType: 'RESTful API',
    protocol: 'HTTP/HTTPS',
    method: 'POST',
    cycle: '실시간',
    
    // 연결 정보
    url: '',
    port: '',
    timeout: '30',
    
    // 요청 파라미터
    requestParams: [
      { no: 1, paramName: '', paramType: '', length: '', required: 'Y', description: '' }
    ],
    
    // 응답 파라미터
    responseParams: [
      { no: 1, paramName: '', paramType: '', length: '', required: 'Y', description: '' }
    ],
    
    // 기타 정보
    errorHandling: '',
    remarks: '',
    writer: '',
    writeDate: new Date().toISOString().split('T')[0]
  });

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleParamChange = (type, index, field, value) => {
    const paramField = type === 'request' ? 'requestParams' : 'responseParams';
    const newParams = [...formData[paramField]];
    newParams[index][field] = value;
    setFormData(prev => ({ ...prev, [paramField]: newParams }));
  };

  const addParam = (type) => {
    const paramField = type === 'request' ? 'requestParams' : 'responseParams';
    const currentParams = formData[paramField];
    const newParam = {
      no: currentParams.length + 1,
      paramName: '',
      paramType: '',
      length: '',
      required: 'Y',
      description: ''
    };
    setFormData(prev => ({
      ...prev,
      [paramField]: [...currentParams, newParam]
    }));
  };

  const deleteParam = (type, index) => {
    const paramField = type === 'request' ? 'requestParams' : 'responseParams';
    const newParams = formData[paramField].filter((_, i) => i !== index)
      .map((param, i) => ({ ...param, no: i + 1 }));
    setFormData(prev => ({ ...prev, [paramField]: newParams }));
  };

  const exportToExcel = () => {
    // CSV 형식으로 생성 (엑셀에서 열 수 있음)
    let csv = '\uFEFF'; // UTF-8 BOM
    
    // 제목
    csv += '인터페이스 정의서\n\n';
    
    // 1. 기본 정보
    csv += '1. 기본 정보\n';
    csv += '항목,내용\n';
    csv += `인터페이스 ID,"${formData.interfaceId}"\n`;
    csv += `인터페이스명,"${formData.interfaceName}"\n`;
    csv += `설명,"${formData.description}"\n`;
    csv += `송신 시스템,"${formData.sendSystem}"\n`;
    csv += `수신 시스템,"${formData.receiveSystem}"\n`;
    csv += `인터페이스 유형,"${formData.interfaceType}"\n`;
    csv += `프로토콜,"${formData.protocol}"\n`;
    csv += `전송 방식,"${formData.method}"\n`;
    csv += `전송 주기,"${formData.cycle}"\n`;
    csv += '\n';
    
    // 2. 연결 정보
    csv += '2. 연결 정보\n';
    csv += '항목,내용\n';
    csv += `URL,"${formData.url}"\n`;
    csv += `PORT,"${formData.port}"\n`;
    csv += `Timeout,"${formData.timeout}초"\n`;
    csv += '\n';
    
    // 3. 요청 파라미터
    csv += '3. 요청 파라미터\n';
    csv += 'No,파라미터명,타입,길이,필수,설명\n';
    formData.requestParams.forEach(param => {
      csv += `${param.no},"${param.paramName}","${param.paramType}","${param.length}","${param.required}","${param.description}"\n`;
    });
    csv += '\n';
    
    // 4. 응답 파라미터
    csv += '4. 응답 파라미터\n';
    csv += 'No,파라미터명,타입,길이,필수,설명\n';
    formData.responseParams.forEach(param => {
      csv += `${param.no},"${param.paramName}","${param.paramType}","${param.length}","${param.required}","${param.description}"\n`;
    });
    csv += '\n';
    
    // 5. 에러 처리
    csv += '5. 에러 처리\n';
    csv += '내용\n';
    csv += `"${formData.errorHandling}"\n`;
    csv += '\n';
    
    // 6. 비고
    csv += '6. 비고\n';
    csv += '내용\n';
    csv += `"${formData.remarks}"\n`;
    csv += '\n';
    
    // 7. 작성 정보
    csv += '작성자,작성일\n';
    csv += `"${formData.writer}","${formData.writeDate}"\n`;
    
    // 다운로드
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `인터페이스정의서_${formData.interfaceId || 'IFID'}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-6xl mx-auto bg-white rounded-lg shadow-lg p-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800">인터페이스 정의서</h1>
          <button
            onClick={exportToExcel}
            className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
          >
            <Download size={20} />
            엑셀로 내보내기
          </button>
        </div>

        {/* 1. 기본 정보 */}
        <section className="mb-8">
          <h2 className="text-xl font-semibold text-gray-800 mb-4 pb-2 border-b-2 border-gray-300">1. 기본 정보</h2>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">인터페이스 ID *</label>
              <input
                type="text"
                value={formData.interfaceId}
                onChange={(e) => handleInputChange('interfaceId', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="IF_001"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">인터페이스명 *</label>
              <input
                type="text"
                value={formData.interfaceName}
                onChange={(e) => handleInputChange('interfaceName', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="고객 정보 조회"
              />
            </div>
            <div className="col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">설명</label>
              <textarea
                value={formData.description}
                onChange={(e) => handleInputChange('description', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                rows="2"
                placeholder="인터페이스에 대한 상세 설명"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">송신 시스템 *</label>
              <input
                type="text"
                value={formData.sendSystem}
                onChange={(e) => handleInputChange('sendSystem', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="업무시스템A"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">수신 시스템 *</label>
              <input
                type="text"
                value={formData.receiveSystem}
                onChange={(e) => handleInputChange('receiveSystem', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="업무시스템B"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">인터페이스 유형</label>
              <select
                value={formData.interfaceType}
                onChange={(e) => handleInputChange('interfaceType', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option>RESTful API</option>
                <option>SOAP</option>
                <option>WebSocket</option>
                <option>FTP</option>
                <option>DB 연동</option>
                <option>MQ</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">프로토콜</label>
              <select
                value={formData.protocol}
                onChange={(e) => handleInputChange('protocol', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option>HTTP/HTTPS</option>
                <option>TCP/IP</option>
                <option>FTP/SFTP</option>
                <option>JDBC</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">전송 방식</label>
              <select
                value={formData.method}
                onChange={(e) => handleInputChange('method', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option>POST</option>
                <option>GET</option>
                <option>PUT</option>
                <option>DELETE</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">전송 주기</label>
              <select
                value={formData.cycle}
                onChange={(e) => handleInputChange('cycle', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option>실시간</option>
                <option>배치(일 1회)</option>
                <option>배치(주 1회)</option>
                <option>배치(월 1회)</option>
                <option>이벤트 기반</option>
              </select>
            </div>
          </div>
        </section>

        {/* 2. 연결 정보 */}
        <section className="mb-8">
          <h2 className="text-xl font-semibold text-gray-800 mb-4 pb-2 border-b-2 border-gray-300">2. 연결 정보</h2>
          <div className="grid grid-cols-3 gap-4">
            <div className="col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">URL *</label>
              <input
                type="text"
                value={formData.url}
                onChange={(e) => handleInputChange('url', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="https://api.example.com/v1/customer"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">PORT</label>
              <input
                type="text"
                value={formData.port}
                onChange={(e) => handleInputChange('port', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="8080"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Timeout (초)</label>
              <input
                type="text"
                value={formData.timeout}
                onChange={(e) => handleInputChange('timeout', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="30"
              />
            </div>
          </div>
        </section>

        {/* 3. 요청 파라미터 */}
        <section className="mb-8">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold text-gray-800 pb-2 border-b-2 border-gray-300">3. 요청 파라미터</h2>
            <button
              onClick={() => addParam('request')}
              className="bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700 text-sm"
            >
              + 추가
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse border border-gray-300">
              <thead className="bg-gray-100">
                <tr>
                  <th className="border border-gray-300 px-3 py-2 text-sm font-medium">No</th>
                  <th className="border border-gray-300 px-3 py-2 text-sm font-medium">파라미터명</th>
                  <th className="border border-gray-300 px-3 py-2 text-sm font-medium">타입</th>
                  <th className="border border-gray-300 px-3 py-2 text-sm font-medium">길이</th>
                  <th className="border border-gray-300 px-3 py-2 text-sm font-medium">필수</th>
                  <th className="border border-gray-300 px-3 py-2 text-sm font-medium">설명</th>
                  <th className="border border-gray-300 px-3 py-2 text-sm font-medium">삭제</th>
                </tr>
              </thead>
              <tbody>
                {formData.requestParams.map((param, index) => (
                  <tr key={index}>
                    <td className="border border-gray-300 px-3 py-2 text-center text-sm">{param.no}</td>
                    <td className="border border-gray-300 px-2 py-1">
                      <input
                        type="text"
                        value={param.paramName}
                        onChange={(e) => handleParamChange('request', index, 'paramName', e.target.value)}
                        className="w-full px-2 py-1 border-0 focus:ring-1 focus:ring-blue-500 text-sm"
                        placeholder="custId"
                      />
                    </td>
                    <td className="border border-gray-300 px-2 py-1">
                      <input
                        type="text"
                        value={param.paramType}
                        onChange={(e) => handleParamChange('request', index, 'paramType', e.target.value)}
                        className="w-full px-2 py-1 border-0 focus:ring-1 focus:ring-blue-500 text-sm"
                        placeholder="String"
                      />
                    </td>
                    <td className="border border-gray-300 px-2 py-1">
                      <input
                        type="text"
                        value={param.length}
                        onChange={(e) => handleParamChange('request', index, 'length', e.target.value)}
                        className="w-full px-2 py-1 border-0 focus:ring-1 focus:ring-blue-500 text-sm"
                        placeholder="20"
                      />
                    </td>
                    <td className="border border-gray-300 px-2 py-1">
                      <select
                        value={param.required}
                        onChange={(e) => handleParamChange('request', index, 'required', e.target.value)}
                        className="w-full px-2 py-1 border-0 focus:ring-1 focus:ring-blue-500 text-sm"
                      >
                        <option value="Y">Y</option>
                        <option value="N">N</option>
                      </select>
                    </td>
                    <td className="border border-gray-300 px-2 py-1">
                      <input
                        type="text"
                        value={param.description}
                        onChange={(e) => handleParamChange('request', index, 'description', e.target.value)}
                        className="w-full px-2 py-1 border-0 focus:ring-1 focus:ring-blue-500 text-sm"
                        placeholder="고객 ID"
                      />
                    </td>
                    <td className="border border-gray-300 px-2 py-1 text-center">
                      <button
                        onClick={() => deleteParam('request', index)}
                        className="text-red-600 hover:text-red-800 text-sm"
                      >
                        삭제
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* 4. 응답 파라미터 */}
        <section className="mb-8">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold text-gray-800 pb-2 border-b-2 border-gray-300">4. 응답 파라미터</h2>
            <button
              onClick={() => addParam('response')}
              className="bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700 text-sm"
            >
              + 추가
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse border border-gray-300">
              <thead className="bg-gray-100">
                <tr>
                  <th className="border border-gray-300 px-3 py-2 text-sm font-medium">No</th>
                  <th className="border border-gray-300 px-3 py-2 text-sm font-medium">파라미터명</th>
                  <th className="border border-gray-300 px-3 py-2 text-sm font-medium">타입</th>
                  <th className="border border-gray-300 px-3 py-2 text-sm font-medium">길이</th>
                  <th className="border border-gray-300 px-3 py-2 text-sm font-medium">필수</th>
                  <th className="border border-gray-300 px-3 py-2 text-sm font-medium">설명</th>
                  <th className="border border-gray-300 px-3 py-2 text-sm font-medium">삭제</th>
                </tr>
              </thead>
              <tbody>
                {formData.responseParams.map((param, index) => (
                  <tr key={index}>
                    <td className="border border-gray-300 px-3 py-2 text-center text-sm">{param.no}</td>
                    <td className="border border-gray-300 px-2 py-1">
                      <input
                        type="text"
                        value={param.paramName}
                        onChange={(e) => handleParamChange('response', index, 'paramName', e.target.value)}
                        className="w-full px-2 py-1 border-0 focus:ring-1 focus:ring-blue-500 text-sm"
                        placeholder="resultCode"
                      />
                    </td>
                    <td className="border border-gray-300 px-2 py-1">
                      <input
                        type="text"
                        value={param.paramType}
                        onChange={(e) => handleParamChange('response', index, 'paramType', e.target.value)}
                        className="w-full px-2 py-1 border-0 focus:ring-1 focus:ring-blue-500 text-sm"
                        placeholder="String"
                      />
                    </td>
                    <td className="border border-gray-300 px-2 py-1">
                      <input
                        type="text"
                        value={param.length}
                        onChange={(e) => handleParamChange('response', index, 'length', e.target.value)}
                        className="w-full px-2 py-1 border-0 focus:ring-1 focus:ring-blue-500 text-sm"
                        placeholder="4"
                      />
                    </td>
                    <td className="border border-gray-300 px-2 py-1">
                      <select
                        value={param.required}
                        onChange={(e) => handleParamChange('response', index, 'required', e.target.value)}
                        className="w-full px-2 py-1 border-0 focus:ring-1 focus:ring-blue-500 text-sm"
                      >
                        <option value="Y">Y</option>
                        <option value="N">N</option>
                      </select>
                    </td>
                    <td className="border border-gray-300 px-2 py-1">
                      <input
                        type="text"
                        value={param.description}
                        onChange={(e) => handleParamChange('response', index, 'description', e.target.value)}
                        className="w-full px-2 py-1 border-0 focus:ring-1 focus:ring-blue-500 text-sm"
                        placeholder="결과 코드"
                      />
                    </td>
                    <td className="border border-gray-300 px-2 py-1 text-center">
                      <button
                        onClick={() => deleteParam('response', index)}
                        className="text-red-600 hover:text-red-800 text-sm"
                      >
                        삭제
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* 5. 에러 처리 */}
        <section className="mb-8">
          <h2 className="text-xl font-semibold text-gray-800 mb-4 pb-2 border-b-2 border-gray-300">5. 에러 처리</h2>
          <textarea
            value={formData.errorHandling}
            onChange={(e) => handleInputChange('errorHandling', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            rows="4"
            placeholder="에러 발생 시 처리 방안 및 에러 코드 정의"
          />
        </section>

        {/* 6. 비고 */}
        <section className="mb-8">
          <h2 className="text-xl font-semibold text-gray-800 mb-4 pb-2 border-b-2 border-gray-300">6. 비고</h2>
          <textarea
            value={formData.remarks}
            onChange={(e) => handleInputChange('remarks', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            rows="3"
            placeholder="기타 참고 사항"
          />
        </section>

        {/* 7. 작성 정보 */}
        <section className="mb-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">작성자</label>
              <input
                type="text"
                value={formData.writer}
                onChange={(e) => handleInputChange('writer', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="홍길동"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">작성일</label>
              <input
                type="date"
                value={formData.writeDate}
                onChange={(e) => handleInputChange('writeDate', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}