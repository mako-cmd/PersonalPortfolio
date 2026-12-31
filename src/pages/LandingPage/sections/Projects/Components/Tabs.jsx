import { Tabs } from "@base-ui/react/tabs";
import * as React from 'react'
import { styled } from '@mui/system'
import IT from './ContentTabs/IT'
import WebDevelopment from './ContentTabs/WebDevelopment'
import UnderConstruction from './ContentTabs/UnderConstruction'

let Styled_Tabs = () => {
  return (
    <Tabs.Root
      style={{
        display: 'flex',
        flexDirection: 'column',
        placeItems: 'center'
      }}
      defaultValue={1}
    >
      <StyledTabsList>
        <StyledTab value={1}>IT</StyledTab>
        <StyledTab value={2}>Software</StyledTab>
        <StyledTab value={3}>Electronics</StyledTab>
        <StyledTab value={4}>Favourites</StyledTab>
      </StyledTabsList>
      <StyledTabPanel value={1}>
        <IT />
      </StyledTabPanel>
      <StyledTabPanel value={2}>
        <WebDevelopment />
      </StyledTabPanel>
      <StyledTabPanel value={3}>
        <UnderConstruction />
      </StyledTabPanel>
      <StyledTabPanel value={4}>
        <UnderConstruction />
      </StyledTabPanel>
    </Tabs.Root>
  )
}

const StyledTab = styled(Tabs.Tab)`
  font-family: IBM Plex Sans, sans-serif;
  color: var(--tab-text);
  cursor: pointer;
  font-size: 0.875rem;
  font-weight: bold;
  background-color: transparent;
  width: 100%;
  padding: 12px;
  margin: 6px 6px;
  border: none;
  border-radius: 7px;
  display: flex;
  justify-content: center;
  transition: all 0.3s;

  &:hover {
    background-color: var(--inset-hover);
  }

  &[data-active] {
    background-color: var(--surface);
    color: var(--tab-text);
  }

  &[data-disabled] {
    opacity: 0.5;
    cursor: not-allowed;
  }

  @media (max-width: 600px) {
    font-size: 0.8rem;
    padding: 10px 8px;
    margin: 6px 2px;
  }
`

const StyledTabPanel = styled(Tabs.Panel)`
  width: 80vw;
  font-family: IBM Plex Sans, sans-serif;
  font-size: 0.875rem;
  display: flex;
  place-content: center;
  place-items: center;
`

const StyledTabsList = styled(Tabs.List)`
  width: auto;
  min-width: 400px;
  padding: 0 50px 0 50px; 
  background-color: var(--inset);
  border-radius: 100px;
  margin-bottom: 4rem;
  display: flex;
  align-items: center;
  justify-content: center;
  align-content: space-between;
  box-shadow: 0px 4px 8px var(--tab-shadow);

  @media (max-width: 600px) {
    min-width: 0;
    padding: 0 14px;
  }
`

export default Styled_Tabs
