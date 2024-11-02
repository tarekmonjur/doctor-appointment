import { View, Text, StyleSheet, ScrollView } from 'react-native';
import React, { useState } from 'react';
import Search from '../components/home_components/Search/Search';
import SpecialistsRender from '../components/explore_components/SpecialistsRenderExplore';
import Loading from './../components/Loading';
import { useGetDoctorsQuery } from './../store/slices';

const ExploreScreen = () => {
  const [query, setQuery] = useState({ limit: 50, search: '' });
  const { data, isLoading } = useGetDoctorsQuery({ ...query });
  const handleSearch = (search) => {
    if (search?.length > 2) {
      setQuery((state) => ({ ...state, search }));
    } else {
      setQuery({ limit: 50 });
    }
  };

  return (
    <View style={Styles.container}>
      {isLoading && <Loading />}
      <Search onSearch={handleSearch} />
      <SpecialistsRender doctorsData={data} />
    </View>
  );
};

export default ExploreScreen;
const Styles = StyleSheet.create({
  container: {
    flexGrow: 1, // Use flexGrow instead of flex to ensure the ScrollView fills the screen
    backgroundColor: '#F9F9F9',
  },
});
