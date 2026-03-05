// services/authService.ts

type VerifyOtpResponse = {
  success: boolean;
  user?: {
    phone: string;
    name: string;
  };
};

export const authService = {
  // Fake OTP verify function
  verifyOtp: async (
    phone: string,
    otp: string
  ): Promise<VerifyOtpResponse> => {
    // simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 1000));

    // Dummy logic
    if (otp === "1234") {
      return {
        success: true,
        user: {
          phone,
          name: "KK User",
        },
      };
    }

    return {
      success: false,
    };
  },

  // Optional: send OTP
  sendOtp: async (phone: string): Promise<{ success: boolean }> => {
    await new Promise((resolve) => setTimeout(resolve, 800));

    console.log("OTP sent to:", phone);

    return { success: true };
  },
};