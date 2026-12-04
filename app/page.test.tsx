import '@testing-library/jest-dom';

import { render, screen } from '@testing-library/react';

import Home from '../app/page';

describe('Home', () => {
  it('renders a folder creation button', () => {
    render(<Home />);

    const folderButton = screen.getByRole('button', {
      name: 'フォルダを作成',
    });

    expect(folderButton).toBeInTheDocument();
  });
});
