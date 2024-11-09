import React from 'react';
// import SpecialistsRender from './SpecialistsRender';
import SpecialistsRenderExplore from '../../explore_components/SpecialistsRenderExplore';
import DoctorsData from '../../../utils/data/DoctorsData';

const Specialists = () => {
  return (
    <>
      <SpecialistsRenderExplore data={DoctorsData} />
    </>
  );
};

export default Specialists;
