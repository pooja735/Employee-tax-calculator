import React, { useState } from 'react';

export default function EmployeeTaxCalculator() {
  const [basicPay, setBasicPay] = useState('');
  const [da, setDa] = useState(0);
  const [hra, setHra] = useState(0);
  const [specialAllowance, setSpecialAllowance] = useState(0);
  const [totalSalary, setTotalSalary] = useState(0);
  const [grade, setGrade] = useState('');
  const [bonus, setBonus] = useState(0);

  const calculateSalary = () => {
  const basic = parseFloat(basicPay);
  if (isNaN(basic) || basic <= 0) {
    alert("Enter salary other than 0!!");
    return;
  }

  const daAmount = basic * 0.3;
  const hraAmount = basic * 0.1;
  const special = basic * 0.05;
  const total = basic + daAmount + hraAmount + special;

  setDa(daAmount);
  setHra(hraAmount);
  setSpecialAllowance(special);
  setTotalSalary(total);
  setGrade('');
  setBonus(0);
};


  const checkGrade = () => {
    if (totalSalary >= 10000 && totalSalary <= 20000) setGrade('A');
    else if (totalSalary >= 20001 && totalSalary <= 30000) setGrade('B');
    else if (totalSalary >= 30001 && totalSalary <= 40000) setGrade('C');
    else if (totalSalary > 40000) setGrade('EXC');
  };

  const checkBonus = () => {
    let bonusAmount = 0;
    const basic = parseFloat(basicPay);
    if (grade === 'A') bonusAmount = basic * 0.15;
    else if (grade === 'B') bonusAmount = basic * 0.12;
    else if (grade === 'C') bonusAmount = basic * 0.06;
    else if (grade === 'EXC') bonusAmount = basic * 0.05;

    setBonus(bonusAmount);
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial', maxWidth: '400px', margin: 'auto' }}>
      <h2>Employee Tax Calculator</h2>
      <input
        type="number"
        placeholder="Enter your basic salary"
        value={basicPay}
        onChange={(e) => setBasicPay(e.target.value)}
      />
      <button onClick={calculateSalary}>Calculate Total Salary</button>

      {totalSalary > 0 && (
        <div>
          <p>DA: {da}</p>
          <p>HRA: {hra}</p>
          <p>Special Allowance: {specialAllowance}</p>
          <p><strong>Total Salary: {totalSalary}</strong></p>
        </div>
      )}

      {totalSalary > 0 && (
        <>
          <button onClick={checkGrade}>Check Grade</button>
          {grade && <p>Your Grade is: {grade}</p>}
        </>
      )}

      {grade && (
        <>
          <button onClick={checkBonus}>Check For Bonus</button>
          {bonus > 0 && (
            <p>
              Your Bonus is {bonus} and your final salary is {totalSalary + bonus}
            </p>
          )}
        </>
      )}
    </div>
  );
}
