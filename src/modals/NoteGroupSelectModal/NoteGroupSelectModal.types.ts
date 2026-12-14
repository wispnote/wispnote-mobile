import { TNoteGroup } from 'api/noteGroups/noteGroups.types';
import {
  TDetachModalHandle,
  TUseDetachModalRefParams,
} from 'hooks/useDetachModalRef/useDetachModalRef.types';

export type TNoteGroupSelectModalState = {
  noteGroups: TNoteGroup[];
  onSelect: (noteGroup: TNoteGroup) => void;
};

export type TNoteGroupSelectModalRef = TDetachModalHandle<TNoteGroupSelectModalState>;

export type TNoteGroupSelectModalProps = TUseDetachModalRefParams<TNoteGroupSelectModalState>;

export type TNoteGroupSelectItemProps = {
  noteGroup: TNoteGroup;
  onPress: (noteGroup: TNoteGroup) => void;
};
