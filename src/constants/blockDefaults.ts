import { BlockStyles } from '../types';

export const DEFAULT_TEXT_STYLES: BlockStyles = {
  desktop: {
    fontSize: 14,
    fontFamily: 'sans-serif',
    color: '#000000',
    lineHeight: '140%',
    paddingTop: 12,
    paddingBottom: 12,
    paddingLeft: 12,
    paddingRight: 12,
    textAlign: 'left',
  },
  mobile: {},
};

export const DEFAULT_HEADING_STYLES: BlockStyles = {
  desktop: {
    fontSize: 24,
    fontFamily: 'sans-serif',
    color: '#000000',
    lineHeight: '140%',
    paddingTop: 12,
    paddingBottom: 12,
    paddingLeft: 12,
    paddingRight: 12,
    textAlign: 'left',
    fontWeight: 'bold',
  },
  mobile: {},
};

export const DEFAULT_IMAGE_STYLES: BlockStyles = {
  desktop: {
    width: 'auto',
    maxWidth: '100%',
  },
  mobile: {},
};

export const DEFAULT_IMAGE_CONTENT_STYLES: BlockStyles = {
  desktop: {
    paddingTop: 12,
    paddingBottom: 12,
    paddingLeft: 12,
    paddingRight: 12,
    textAlign: 'center',
  },
  mobile: {},
};

export const DEFAULT_BUTTON_STYLES: BlockStyles = {
  desktop: {
    width: 'auto',
    fontSize: 14,
    lineHeight: '140%',
    borderRadius: 4,
    fontFamily: 'sans-serif',
    paddingTop: 10,
    paddingBottom: 10,
    paddingLeft: 20,
    paddingRight: 20,
    backgroundColor: '#171717',
    color: '#ffffff',
    display: 'inline-block',
    textDecoration: 'none',
  },
  mobile: {},
};

export const DEFAULT_BUTTON_CONTENT_STYLES: BlockStyles = {
  desktop: {
    textAlign: 'center',
    paddingTop: 12,
    paddingBottom: 12,
    paddingLeft: 12,
    paddingRight: 12,
  },
  mobile: {},
};

export const DEFAULT_DIVIDER_STYLES: BlockStyles = {
  desktop: {
    width: '100%',
    borderTopStyle: 'solid',
    borderTopColor: '#cccccc',
    borderTopWidth: 1,
    display: 'inline-block',
    verticalAlign: 'middle',
  },
  mobile: {},
};

export const DEFAULT_DIVIDER_CONTENT_STYLES: BlockStyles = {
  desktop: {
    paddingTop: 12,
    paddingBottom: 12,
    paddingLeft: 12,
    paddingRight: 12,
    textAlign: 'center',
  },
  mobile: {},
};

export const DEFAULT_SPACER_STYLES: BlockStyles = {
  desktop: {
    height: 20,
  },
  mobile: {},
};

export const DEFAULT_CONTENT_STYLES: BlockStyles = {
  desktop: {
    backgroundColor: 'transparent',
    paddingTop: 0,
    paddingLeft: 0,
    paddingRight: 0,
    paddingBottom: 0,
  },
  mobile: {},
};

export const DEFAULT_CONTENT_CONTENT_STYLES: BlockStyles = {
  desktop: {
    backgroundColor: 'transparent',
  },
  mobile: {},
};

export const DEFAULT_COLUMN_STYLES: BlockStyles = {
  desktop: {
    backgroundColor: 'transparent',
    paddingTop: 0,
    paddingLeft: 0,
    paddingRight: 0,
    paddingBottom: 0,
  },
  mobile: {},
};

export const DEFAULT_COLUMN_CONTENT_STYLES: BlockStyles = {
  desktop: {
    backgroundColor: '#ffffff',
  },
  mobile: {},
};
