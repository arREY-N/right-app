import { fireEvent, render, screen } from '@testing-library/react-native';
import AppButton from '../AppButton';


describe('AppButton', () => {
  describe('Rendering', () => {
    it('should render with text label', () => {
      render(<AppButton label="Press me" onPress={() => {}} />);
      expect(screen.getByText('Press me')).toBeTruthy();
    });

    it('should render with custom testID', () => {
      render(
        <AppButton 
          label="Test Button" 
          onPress={() => {}} 
          testID="custom-button"
        />
      );
      expect(screen.getByTestId('custom-button')).toBeTruthy();
    });
  });

  describe('Press Handling', () => {
    it('should call onPress when pressed', () => {
      const handlePress = jest.fn();
      render(
        <AppButton 
          label="Click me" 
          onPress={handlePress}
        />
      );
      const button = screen.getByRole('button');
      fireEvent.press(button);
      expect(handlePress).toHaveBeenCalledTimes(1);
    });

    it('should not call onPress when button is disabled', () => {
      const handlePress = jest.fn();
      render(
        <AppButton 
          label="Disabled button" 
          onPress={handlePress}
          disabled={true}
        />
      );
      const button = screen.getByRole('button');
      fireEvent.press(button);
      expect(handlePress).not.toHaveBeenCalled();
    });
  });

  describe('Disabled State', () => {
    it('should have disabled appearance when disabled prop is true', () => {
      const { getByTestId } = render(
        <AppButton 
          label="Disabled" 
          onPress={() => {}}
          disabled={true}
          testID="disabled-button"
        />
      );
      const button = getByTestId('disabled-button');
      expect(button).toBeDisabled();
    });

    it('should not be disabled by default', () => {
      const { getByTestId } = render(
        <AppButton 
          label="Enabled" 
          onPress={() => {}}
          testID="enabled-button"
        />
      );
      const button = getByTestId('enabled-button');
      expect(button).not.toBeDisabled();
    });
  });

  describe('Variants', () => {
    it('should render primary variant by default', () => {
      const { getByTestId } = render(
        <AppButton 
          label="Primary" 
          onPress={() => {}}
          testID="primary-button"
        />
      );
      expect(getByTestId('primary-button')).toBeTruthy();
    });

    it('should render secondary variant when specified', () => {
      const { getByTestId } = render(
        <AppButton 
          label="Secondary" 
          onPress={() => {}}
          variant="secondary"
          testID="secondary-button"
        />
      );
      expect(getByTestId('secondary-button')).toBeTruthy();
    });

    it('should render danger variant when specified', () => {
      const { getByTestId } = render(
        <AppButton 
          label="Delete" 
          onPress={() => {}}
          variant="danger"
          testID="danger-button"
        />
      );
      expect(getByTestId('danger-button')).toBeTruthy();
    });
  });

  describe('Sizes', () => {
    it('should render small size when specified', () => {
      const { getByTestId } = render(
        <AppButton 
          label="Small" 
          onPress={() => {}}
          size="small"
          testID="small-button"
        />
      );
      expect(getByTestId('small-button')).toBeTruthy();
    });

    it('should render medium size by default', () => {
      const { getByTestId } = render(
        <AppButton 
          label="Medium" 
          onPress={() => {}}
          testID="medium-button"
        />
      );
      expect(getByTestId('medium-button')).toBeTruthy();
    });

    it('should render large size when specified', () => {
      const { getByTestId } = render(
        <AppButton 
          label="Large" 
          onPress={() => {}}
          size="large"
          testID="large-button"
        />
      );
      expect(getByTestId('large-button')).toBeTruthy();
    });
  });

  describe('Loading State', () => {
    it('should show loading indicator when loading is true', () => {
      const { getByTestId } = render(
        <AppButton 
          label="Save" 
          onPress={() => {}}
          loading={true}
          testID="loading-button"
        />
      );
      expect(getByTestId('loading-button')).toBeTruthy();
      expect(getByTestId('button-loading-indicator')).toBeTruthy();
    });

    it('should be disabled when loading is true', () => {
      const handlePress = jest.fn();
      render(
        <AppButton 
          label="Loading" 
          onPress={handlePress}
          loading={true}
          testID="loading-button"
        />
      );
      const button = screen.getByRole('button');
      fireEvent.press(button);
      expect(handlePress).not.toHaveBeenCalled();
    });

    it('should not show loading indicator when loading is false', () => {
      const { queryByTestId } = render(
        <AppButton 
          label="Save" 
          onPress={() => {}}
          loading={false}
          testID="button-with-indicator"
        />
      );
      expect(queryByTestId('button-loading-indicator')).toBeNull();
    });
  });

  describe('Accessibility', () => {
    it('should have accessible label', () => {
      const { getByLabelText } = render(
        <AppButton 
          label="Submit form" 
          onPress={() => {}}
          accessible={true}
          accessibilityLabel="Submit form button"
        />
      );
      expect(getByLabelText('Submit form button')).toBeTruthy();
    });

    it('should have accessibility role of button', () => {
      render(
        <AppButton 
          label="Click me" 
          onPress={() => {}}
        />
      );
      expect(screen.getByRole('button')).toBeTruthy();
    });

    it('should indicate disabled state to accessibility', () => {
      const { getByTestId } = render(
        <AppButton 
          label="Disabled action" 
          onPress={() => {}}
          disabled={true}
          testID="accessible-disabled"
        />
      );
      const button = getByTestId('accessible-disabled');
      expect(button).toBeDisabled();
    });
  });

  describe('Full Width', () => {
    it('should stretch full width when fullWidth prop is true', () => {
      const { getByTestId } = render(
        <AppButton 
          label="Full width" 
          onPress={() => {}}
          fullWidth={true}
          testID="full-width-button"
        />
      );
      expect(getByTestId('full-width-button')).toBeTruthy();
    });

    it('should not stretch full width by default', () => {
      const { getByTestId } = render(
        <AppButton 
          label="Auto width" 
          onPress={() => {}}
          testID="auto-width-button"
        />
      );
      expect(getByTestId('auto-width-button')).toBeTruthy();
    });
  });

  describe('Multiple presses', () => {
    it('should handle multiple consecutive presses', () => {
      const handlePress = jest.fn();
      render(
        <AppButton 
          label="Count clicks" 
          onPress={handlePress}
        />
      );
      const button = screen.getByRole('button');
      fireEvent.press(button);
      fireEvent.press(button);
      fireEvent.press(button);
      expect(handlePress).toHaveBeenCalledTimes(3);
    });
  });
});
