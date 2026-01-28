export type Operation = '+' | '-' | '*' | '/' | '=' | 'C' | 'CE';

export interface CalculatorState {
  display: string;
  previousValue: number | null;
  currentValue: number | null;
  operation: Operation | null;
  waitingForNewValue: boolean;
}

export class Calculator {
  private state: CalculatorState;

  constructor() {
    this.state = {
      display: '0',
      previousValue: null,
      currentValue: null,
      operation: null,
      waitingForNewValue: false
    };
  }

  public getState(): CalculatorState {
    return { ...this.state };
  }

  public inputDigit(digit: string): CalculatorState {
    if (this.state.waitingForNewValue) {
      this.state.display = digit;
      this.state.waitingForNewValue = false;
    } else {
      this.state.display = this.state.display === '0' ? digit : this.state.display + digit;
    }
    
    this.state.currentValue = parseFloat(this.state.display);
    return { ...this.state };
  }

  public inputDecimal(): CalculatorState {
    if (this.state.waitingForNewValue) {
      this.state.display = '0.';
      this.state.waitingForNewValue = false;
    } else if (this.state.display.indexOf('.') === -1) {
      this.state.display += '.';
    }
    
    return { ...this.state };
  }

  public inputOperation(nextOperation: Operation): CalculatorState {
    const inputValue = parseFloat(this.state.display);

    if (this.state.previousValue === null) {
      this.state.previousValue = inputValue;
    } else if (this.state.operation && !this.state.waitingForNewValue) {
      const currentValue = this.state.previousValue || 0;
      const newValue = this.performOperation(currentValue, inputValue, this.state.operation);
      
      this.state.display = String(newValue);
      this.state.previousValue = newValue;
      this.state.currentValue = newValue;
    }

    this.state.waitingForNewValue = true;
    this.state.operation = nextOperation;
    
    return { ...this.state };
  }

  public clear(): CalculatorState {
    this.state = {
      display: '0',
      previousValue: null,
      currentValue: null,
      operation: null,
      waitingForNewValue: false
    };
    return { ...this.state };
  }

  public clearEntry(): CalculatorState {
    this.state.display = '0';
    this.state.currentValue = null;
    this.state.waitingForNewValue = true;
    return { ...this.state };
  }

  private performOperation(firstValue: number, secondValue: number, operation: Operation): number {
    switch (operation) {
      case '+':
        return firstValue + secondValue;
      case '-':
        return firstValue - secondValue;
      case '*':
        return firstValue * secondValue;
      case '/':
        return secondValue !== 0 ? firstValue / secondValue : 0;
      case '=':
        return secondValue;
      default:
        return secondValue;
    }
  }
}
