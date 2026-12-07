import React from 'react';
import Scrollbar from '../src/Scrollbar';
import sinon from 'sinon';
import { fireEvent, render, screen, act } from '@testing-library/react';
import { testStandardProps } from './utils';
import type { ScrollbarInstance } from '../src/Scrollbar';

describe('Scrollbar', () => {
  testStandardProps(<Scrollbar />);

  it('Should render a scrollbar', async () => {
    await act(async () => {
      render(<Scrollbar />);
    });

    expect(screen.getByRole('scrollbar', { hidden: true })).to.have.class('rs-scrollbar');
  });

  it('Should be hidden from assistive technology', async () => {
    await act(async () => {
      render(<Scrollbar />);
    });

    expect(screen.queryByRole('scrollbar')).to.equal(null);
    expect(screen.getByRole('scrollbar', { hidden: true })).to.have.attr('aria-hidden', 'true');
  });

  it('Should render a vertical scrollbar', async () => {
    await act(async () => {
      render(<Scrollbar vertical />);
    });

    expect(screen.getByRole('scrollbar', { hidden: true })).to.have.class('rs-scrollbar-vertical');
  });

  it('Should render a scroll handle with correct width', async () => {
    await act(async () => {
      render(<Scrollbar scrollLength={1000} length={100} />);
    });

    expect(screen.getByRole('button', { hidden: true }).style.width).to.equal('10%');
  });

  it('Should trigger onMouseDown callback', async () => {
    const onMouseDown = sinon.spy();

    await act(async () => {
      render(<Scrollbar onMouseDown={onMouseDown} />);
    });

    fireEvent.mouseDown(screen.getByRole('button', { hidden: true }));

    expect(onMouseDown).to.have.been.calledOnce;
  });

  it('Should apply custom styles', async () => {
    await act(async () => {
      render(<Scrollbar style={{ fontSize: 12 }} />);
    });

    expect(screen.getByRole('scrollbar', { hidden: true })).to.have.style('font-size', '12px');
  });

  it('Should update scroll handle position without triggering onScroll', async () => {
    const ref = React.createRef<ScrollbarInstance>();
    
    await act(async () => {
      render(<Scrollbar length={100} scrollLength={1000} ref={ref} />);
    });

    await act(async () => {
      ref.current?.onWheelScroll(100);
    });

    expect(screen.getByRole('button', { hidden: true }).style.transform).to.equal('translate3d(10px, 0px, 0px)');
  });
});
