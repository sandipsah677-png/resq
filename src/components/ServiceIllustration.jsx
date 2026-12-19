import React from 'react';
import {
  TowTruckIcon,
  BatteryIcon,
  FuelIcon,
  TyreIcon,
  LockoutIcon,
  MinorRepairsIcon,
} from './Icons';

export default function ServiceIllustration({ serviceId, className = 'w-11 h-11' }) {
  switch (serviceId) {
    case 'towing':
      return <TowTruckIcon className={className} />;
    case 'battery':
      return <BatteryIcon className={className} />;
    case 'fuel':
      return <FuelIcon className={className} />;
    case 'tyre':
      return <TyreIcon className={className} />;
    case 'lockout':
      return <LockoutIcon className={className} />;
    case 'repairs':
      return <MinorRepairsIcon className={className} />;
    default:
      return <TowTruckIcon className={className} />;
  }
}
