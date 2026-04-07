import { useAppDispatch, useAppSelector } from '../app/hooks'
import {
  addUser as addUserAction,
  removeUser as removeUserAction,
  selectUsers,
  type User,
} from '../features/users/userSlice'

export function useUsers() {
  const dispatch = useAppDispatch()
  const users = useAppSelector(selectUsers)

  const getUsers = () => users

  const addUser = (user: User) => {
    dispatch(addUserAction(user))
  }

  const removeUser = (id: string) => {
    dispatch(removeUserAction(id))
  }

  return {
    users,
    getUsers,
    addUser,
    removeUser,
  }
}
