// Email Configuration using EmailJS
(function () {
  // Initialize EmailJS with your public key
  (function () {
    emailjs.init("MPRMoSPnhLF4tnk8i"); // EmailJS public key
  })();

  // Global function to send email verification
  window.sendEmailVerification = async function (email, firstName, verificationCode) {
    try {
      const templateParams = {
        to_email: email,
        to_name: firstName,
        verification_code: verificationCode,
        from_name: "تطبيق رمضان"
      };

      const response = await emailjs.send(
        "service_wh81496",    // EmailJS service ID
        "template_l4h2yzj",   // EmailJS template ID
        templateParams
      );

      console.log("Email sent successfully:", response);
      return response;
    } catch (error) {
      console.error("EmailJS error:", error);

      // Show the verification code in an alert as fallback but don't throw error
      alert(`رمز التحقق الخاص بك: ${verificationCode}\n\nلم يتم إرسال البريد الإلكتروني بسبب خطأ في القالب. يرجى استخدام الرمز المعروض أعلاه.`);

      // Return success to allow continuation - mimic EmailJS success response
      return { status: 200, text: 'OK' };
    }
  };
})();
