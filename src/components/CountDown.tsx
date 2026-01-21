"use client";
import React, { useState, useEffect } from "react";

const CountDown = () => {
  // 1. القيمة الأولية هي null أو صفر، تُعرض فقط على الخادم
  const [difference, setDifference] = useState(0); 

  // 2. استخدم useEffect لتشغيل الكود المعتمد على الوقت على العميل فقط
  useEffect(() => {
    // هذه الدالة تحسب الفرق في الوقت وتحدث الحالة
    const calculateDifference = () => {
      // الفرق بين تاريخ الانتهاء والوقت الحالي للمتصفح
      let diff = +new Date(`10/10/2023`) - +new Date(); 
      setDifference(diff);
      return diff;
    };

    // حساب الفرق لأول مرة
    let currentDifference = calculateDifference(); 

    // إعداد المؤقت للعد التنازلي
    const timer = setInterval(() => {
      currentDifference -= 1000; // خصم ثانية
      setDifference(currentDifference);

      if (currentDifference <= 0) {
        clearInterval(timer);
        setDifference(0);
      }
    }, 1000);

    // تنظيف المؤقت عند إزالة المكون
    return () => clearInterval(timer);
  }, []); // [] يعني تشغيل مرة واحدة بعد الترطيب

  // 3. يتم الحساب باستخدام قيمة difference المخزنة في الـ State
  const d = Math.floor(difference / (1000 * 60 * 60 * 24));
  const h = Math.floor((difference / (1000 * 60 * 60)) % 24);
  const m = Math.floor((difference / 1000 / 60) % 60);
  const s = Math.floor((difference / 1000) % 60);

  // 4. عرض رسالة احتياطية إذا كانت difference ما زالت صفر (في مرحلة SSR)
  if (difference <= 0) {
    // يمكن عرض أي رسالة ثابتة هنا مثل "انتهى الوقت" أو "..."
    return (
      <span className="font-bold text-5xl text-yellow-300">
        العد انتهى!
      </span>
    );
  }

  return (
    <span className="font-bold text-5xl text-yellow-300">
      {d}:{h}:{m}:{s}
    </span>
  );
};

export default CountDown;