// task_5/js/main.ts

// Brand convention: unique property prevents accidental mixing
export interface MajorCredits {
    credits: number;
    _majorBrand: "Major"; // brand marker
  }
  
  export interface MinorCredits {
    credits: number;
    _minorBrand: "Minor"; // brand marker
  }
  
  // Function to sum major credits
  export function sumMajorCredits(
    subject1: MajorCredits,
    subject2: MajorCredits
  ): MajorCredits {
    return {
      credits: subject1.credits + subject2.credits,
      _majorBrand: "Major",
    };
  }
  
  // Function to sum minor credits
  export function sumMinorCredits(
    subject1: MinorCredits,
    subject2: MinorCredits
  ): MinorCredits {
    return {
      credits: subject1.credits + subject2.credits,
      _minorBrand: "Minor",
    };
  }
  