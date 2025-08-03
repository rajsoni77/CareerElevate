import { currentUser } from '@clerk/nextjs/server'
import { db } from './prisma'

export const checkUser = async () => {
  const user = await currentUser()

  if (!user) {
    return null
  }

  try {
    const loggedInUser = await db.user.findFirst({
      where: {
        OR: [
          { clerkUserId: user.id },
          { email: user.emailAddresses[0].emailAddress }
        ]
      }
    })

    if (loggedInUser) {
      // If user exists but clerkUserId doesn't match, update it
      if (loggedInUser.clerkUserId !== user.id) {
        return await db.user.update({
          where: { id: loggedInUser.id },
          data: { clerkUserId: user.id }
        })
      }
      return loggedInUser
    }

    const name = `${user.firstName} ${user.lastName}`

    const newUser = await db.user.create({
      data: {
        clerkUserId: user.id,
        name,
        imageUrl: user.imageUrl,
        email: user.emailAddresses[0].emailAddress
      }
    })

    return newUser
  } catch (error) {
    console.log(error.message)
  }
}
